import React from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { Calculator } from 'lucide-react';

interface PriceCardProps {
  product: Product;
}

export const PriceCard: React.FC<PriceCardProps> = ({ product }) => {
  const { exchangeRate } = useStore();

  // Price Calculation Logic
  // product.priceINR is the price for the specific SKU Unit (e.g. Carton, Pack)
  // product.weightKg is the weight divisor to get Per Kg price
  const pricePerKgINR = product.priceINR / product.weightKg;
  const pricePerKgToman = pricePerKgINR * exchangeRate.inrToToman;

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-start">
        <div>
          <h3 className="font-bold text-gray-900">{product.name}</h3>
          <p className="text-xs text-gray-500">{product.packagingSpec}</p>
        </div>
        <span className="text-xs font-mono bg-gray-200 text-gray-600 px-2 py-1 rounded">
          {product.sku}
        </span>
      </div>
      
      <div className="p-4 space-y-4">
        <div className="flex items-baseline justify-between">
           <span className="text-sm text-gray-500">Unit Price ({product.packagingSpec})</span>
           <span className="font-semibold text-gray-900">₹{product.priceINR.toLocaleString()}</span>
        </div>
        
        <div className="border-t border-dashed border-gray-200 my-2"></div>
        
        {/* Highlighted Per Kg Price */}
        <div className="bg-amber-50 rounded-lg p-3 text-center border border-amber-100">
           <p className="text-xs text-amber-800 uppercase font-bold tracking-wide mb-1">Effective Price Per Kg</p>
           <div className="flex items-center justify-center gap-2">
             <span className="text-2xl font-bold text-gray-900">₹{pricePerKgINR.toFixed(1)}</span>
             <span className="text-xs text-gray-500">/ kg (CIF)</span>
           </div>
           <div className="mt-1 text-xs text-gray-400">
             ≈ {Math.round(pricePerKgToman).toLocaleString()} Toman / kg
           </div>
        </div>

        <p className="text-[10px] text-gray-400 text-center">
           Last updated: {new Date(product.lastUpdated).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};