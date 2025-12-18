export interface ExchangeRate {
  inrToToman: number; // SELL Rate
  lastUpdated: string; // ISO string
  source: string;
}

export type PricingMethod = 'per_kg' | 'per_unit';

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  packagingSpec: string; // e.g., "5kg Carton"
  priceINR: number; // The base price entered by admin
  weightKg: number; // Used to calculate per-kg price
  isActive: boolean;
  lastUpdated: string;
}

export interface AuditLog {
  id: string;
  action: string;
  details: string;
  timestamp: string;
  user: string;
}

export const SKUS = {
  MAZAFATI_5KG: 'mazafati-5kg',
  MAZAFATI_7KG: 'mazafati-7kg',
  SHAHANI_1_5KG: 'shahani-1.5kg',
  SHAHANI_2KG: 'shahani-2kg',
  SHAHANI_3KG: 'shahani-3kg',
  KABKAB: 'kabkab-bulk'
};