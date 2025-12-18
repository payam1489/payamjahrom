import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ExchangeRate, AuditLog, SKUS } from '../types';

interface StoreContextType {
  products: Product[];
  exchangeRate: ExchangeRate;
  auditLogs: AuditLog[];
  isLoading: boolean;
  updateProductPrice: (productId: string, newPrice: number) => void;
  toggleProductStatus: (productId: string) => void;
  refreshExchangeRate: () => void;
  isAdmin: boolean;
  loginAdmin: () => void;
  logoutAdmin: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    sku: SKUS.MAZAFATI_5KG,
    name: 'Mazafati Dates (5kg)',
    description: 'Fresh, soft dates in loose/telescopic carton.',
    packagingSpec: '5kg Carton',
    priceINR: 550, 
    weightKg: 5.0,
    isActive: true,
    lastUpdated: new Date().toISOString()
  },
  {
    id: '2',
    sku: SKUS.MAZAFATI_7KG,
    name: 'Mazafati Dates (7kg)',
    description: 'Master carton with 12 x 600g packs.',
    packagingSpec: '7.2kg Master Carton',
    priceINR: 820,
    weightKg: 7.2, // 12 * 600g = 7.2kg
    isActive: true,
    lastUpdated: new Date().toISOString()
  },
  {
    id: '3',
    sku: SKUS.SHAHANI_1_5KG,
    name: 'Shahani Dates (1.5kg)',
    description: 'Premium Shahani in consumer pack.',
    packagingSpec: '1.5kg Pack',
    priceINR: 180,
    weightKg: 1.5,
    isActive: true,
    lastUpdated: new Date().toISOString()
  },
  {
    id: '4',
    sku: SKUS.SHAHANI_2KG,
    name: 'Shahani Dates (2kg)',
    description: 'Premium Shahani in mid-size pack.',
    packagingSpec: '2kg Pack',
    priceINR: 230,
    weightKg: 2.0,
    isActive: true,
    lastUpdated: new Date().toISOString()
  },
  {
    id: '5',
    sku: SKUS.SHAHANI_3KG,
    name: 'Shahani Dates (3kg)',
    description: 'Premium Shahani family pack.',
    packagingSpec: '3kg Pack',
    priceINR: 340,
    weightKg: 3.0,
    isActive: true,
    lastUpdated: new Date().toISOString()
  },
  {
    id: '6',
    sku: SKUS.KABKAB,
    name: 'Kabkab Dates',
    description: 'Standard Export Grade.',
    packagingSpec: '10kg Bulk',
    priceINR: 95,
    weightKg: 1.0, // Priced per kg directly
    isActive: true,
    lastUpdated: new Date().toISOString()
  }
];

// Simulate a rate fetched 30 mins ago
// Updated to reflect realistic Toman rate (e.g. 1465 Toman = 14650 Rial)
const INITIAL_RATE: ExchangeRate = {
  inrToToman: 1465.00, // SELL Rate
  lastUpdated: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  source: 'bonbast.com'
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [exchangeRate, setExchangeRate] = useState<ExchangeRate>(INITIAL_RATE);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Simulate periodic background refresh of exchange rate
  useEffect(() => {
    const interval = setInterval(() => {
      refreshExchangeRate();
    }, 1000 * 60 * 30); // 30 mins
    return () => clearInterval(interval);
  }, []);

  const refreshExchangeRate = () => {
    // In real app, this calls the backend API
    setIsLoading(true);
    setTimeout(() => {
      setExchangeRate({
        inrToToman: 1460 + Math.random() * 10, // Simulated fluctuation around realistic rate
        lastUpdated: new Date().toISOString(),
        source: 'bonbast.com'
      });
      setIsLoading(false);
    }, 1000);
  };

  const updateProductPrice = (productId: string, newPrice: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const oldPrice = product.priceINR;
    const timestamp = new Date().toISOString();

    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return { ...p, priceINR: newPrice, lastUpdated: timestamp };
      }
      return p;
    }));

    // Add Audit Log
    const newLog: AuditLog = {
      id: Math.random().toString(36).substr(2, 9),
      action: 'UPDATE_PRICE',
      details: `Updated ${product.sku} price from ₹${oldPrice} to ₹${newPrice}`,
      timestamp,
      user: 'SuperAdmin'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const toggleProductStatus = (productId: string) => {
    setProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, isActive: !p.isActive } : p
    ));
    
    const product = products.find(p => p.id === productId);
    if(product) {
       const newLog: AuditLog = {
        id: Math.random().toString(36).substr(2, 9),
        action: 'TOGGLE_STATUS',
        details: `Changed ${product.sku} status to ${!product.isActive ? 'Active' : 'Inactive'}`,
        timestamp: new Date().toISOString(),
        user: 'SuperAdmin'
      };
      setAuditLogs(prev => [newLog, ...prev]);
    }
  };

  const loginAdmin = () => setIsAdmin(true);
  const logoutAdmin = () => setIsAdmin(false);

  return (
    <StoreContext.Provider value={{
      products,
      exchangeRate,
      auditLogs,
      isLoading,
      updateProductPrice,
      toggleProductStatus,
      refreshExchangeRate,
      isAdmin,
      loginAdmin,
      logoutAdmin
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};