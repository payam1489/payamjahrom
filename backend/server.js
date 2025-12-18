/**
 * BACKEND SERVER (Node.js)
 * 
 * To run:
 * 1. npm init -y
 * 2. npm install express pg puppeteer node-cron cors dotenv
 * 3. node server.js
 * 
 * Database Schema: See backend/schema.postgres.sql.txt
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cron = require('node-cron');
const { Pool } = require('pg');
const puppeteer = require('puppeteer');

const app = express();
const PORT = process.env.PORT || 5000;

// Database Connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.use(cors());
app.use(express.json());

// --- SCRAPER LOGIC ---
async function fetchBonbastRate() {
  console.log('Starting Bonbast fetch...');
  let browser = null;
  try {
    browser = await puppeteer.launch({ 
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox'] 
    });
    const page = await browser.newPage();
    
    // Set user agent to avoid detection
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');
    await page.goto('https://bonbast.com', { waitUntil: 'domcontentloaded', timeout: 60000 });
    
    const inrRateRial = await page.evaluate(() => {
      // Helper: clean text to number
      const parseVal = (str) => {
        if (!str) return null;
        // Remove commas, keep digits and dots
        const cleaned = str.replace(/[^0-9.]/g, '');
        return parseFloat(cleaned);
      };

      // 1. Try finding by ID (common in bonbast)
      const rowById = document.getElementById('inr');
      if (rowById) {
        const cells = rowById.querySelectorAll('td');
        // Cell structure: Code | Currency | Sell | Buy
        // Index 2 is usually SELL
        if (cells.length >= 3) return parseVal(cells[2].innerText);
      }

      // 2. Fallback: Find row by text
      const rows = Array.from(document.querySelectorAll('tr'));
      const inrRow = rows.find(r => 
        r.innerText.toUpperCase().includes('INR') || 
        r.innerText.toUpperCase().includes('INDIAN RUPEE')
      );
      
      if (!inrRow) return null;
      
      const cells = inrRow.querySelectorAll('td');
      if (cells.length < 3) return null;
      
      return parseVal(cells[2].innerText);
    });

    if (inrRateRial && !isNaN(inrRateRial)) {
      console.log(`Fetched Raw Rate (Rial): ${inrRateRial}`);

      // VALIDATION: Sanity check for Rial rate (Expect between 8,000 and 25,000)
      if (inrRateRial < 8000 || inrRateRial > 25000) {
        throw new Error(`Fetched rate ${inrRateRial} Rial is outside reasonable range (8000-25000). Rejecting.`);
      }

      // CONVERSION: Rial to Toman (Divide by 10)
      const inrRateToman = inrRateRial / 10;
      console.log(`Converted Rate: ${inrRateToman} Toman`);

      await pool.query(
        'INSERT INTO exchange_rates (rate_inr_toman, source, status) VALUES ($1, $2, $3)',
        [inrRateToman, 'bonbast.com', 'success']
      );
      return inrRateToman;
    } else {
      throw new Error('Could not parse INR rate from page');
    }
  } catch (error) {
    console.error('Scraping failed:', error.message);
    await pool.query(
      'INSERT INTO exchange_rates (rate_inr_toman, source, status) VALUES ($1, $2, $3)',
      [0, 'bonbast.com', 'failed']
    );
  } finally {
    if (browser) await browser.close();
  }
}

// --- API ENDPOINTS ---

app.get('/api/public/data', async (req, res) => {
  try {
    const rateRes = await pool.query(`
      SELECT rate_inr_toman, created_at 
      FROM exchange_rates 
      WHERE status = 'success' 
      ORDER BY created_at DESC 
      LIMIT 1
    `);
    
    const productsRes = await pool.query(`
      SELECT * FROM products WHERE is_active = true
    `);

    res.json({
      exchangeRate: rateRes.rows[0] || { rate_inr_toman: 0, created_at: null },
      products: productsRes.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/price', async (req, res) => {
  const { productId, priceINR, userId } = req.body;
  
  try {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        'UPDATE products SET price_inr = $1, updated_at = NOW(), updated_by = $2 WHERE id = $3',
        [priceINR, userId, productId]
      );
      await client.query(
        'INSERT INTO audit_logs (action, details, user_id) VALUES ($1, $2, $3)',
        ['UPDATE_PRICE', `Product ${productId} price set to ${priceINR}`, userId]
      );
      await client.query('COMMIT');
      res.json({ success: true });
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- EXECUTION GUARD ---
// The backend server will ONLY run if ENABLE_BACKEND is set to 'true'.
// This prevents it from running in the frontend Preview environment.
if (process.env.ENABLE_BACKEND === 'true') {
  console.log('Backend enabled. Starting services...');
  
  // 1. Start Cron Job
  cron.schedule('*/30 * * * *', () => {
    fetchBonbastRate();
  });

  // 2. Start Express Server
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
} else {
  console.log("Backend services disabled. (ENABLE_BACKEND != true)");
}