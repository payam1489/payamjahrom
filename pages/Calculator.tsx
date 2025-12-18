import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowRightLeft } from 'lucide-react';

export const Calculator: React.FC = () => {
  const { exchangeRate } = useStore();
  const [inrAmount, setInrAmount] = useState<number>(100000);
  
  const tomanAmount = inrAmount * exchangeRate.inrToToman;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Quick Converter</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
          
          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2">Amount in INR (₹)</label>
            <input 
              type="number" 
              value={inrAmount}
              onChange={(e) => setInrAmount(Number(e.target.value))}
              className="w-full text-2xl font-bold p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>

          <div className="flex-shrink-0">
             <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
               <ArrowRightLeft className="w-6 h-6" />
             </div>
          </div>

          <div className="w-full">
            <label className="block text-sm font-medium text-gray-700 mb-2">Equivalent in Toman</label>
            <div className="w-full text-2xl font-bold p-4 bg-gray-50 border border-gray-200 rounded-lg text-gray-500">
              {tomanAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </div>
          </div>
        
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center text-sm text-gray-400">
          Based on current Bonbast SELL rate: 1 INR = {exchangeRate.inrToToman.toFixed(2)} Toman
        </div>
      </div>
    </div>
  );
};