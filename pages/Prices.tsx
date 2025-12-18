import React from 'react';
import { useStore } from '../context/StoreContext';
import { PriceCard } from '../components/PriceCard';
import { AlertCircle } from 'lucide-react';

export const Prices: React.FC = () => {
  const { products, isLoading } = useStore();
  const activeProducts = products.filter(p => p.isActive);

  if (isLoading) return <div className="p-10 text-center">Loading prices...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Current CIF Prices</h1>
          <p className="text-gray-500 mt-2">
            Effective prices for Indian Ports (Mundra / Nhava Sheva).
          </p>
        </div>
        <div className="text-right hidden md:block">
           <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
             Refreshed just now
           </span>
        </div>
      </div>

      {/* Disclaimer Inline */}
      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-8">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <p className="text-sm text-amber-800">
            <strong>Note on Pricing:</strong> All values below are calculated based on the current exchange rate. 
            The "Per Kg" price is derived from the carton/pack price for your comparison. 
            Final transaction is based on the Unit Price.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeProducts.map(product => (
          <PriceCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};