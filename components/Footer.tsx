import React from 'react';
import { AlertCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">jahromdates.com</h3>
            <p className="text-sm text-gray-500 max-w-xs">
              Premium Iranian dates direct from the source. Specialized in serving the Indian market with transparent CIF pricing.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-2">Legal Disclaimer</h4>
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <p className="text-xs text-blue-800 leading-relaxed">
                All prices displayed are indicative and based on CIF terms for Mundra and Nhava Sheva ports. 
                Exchange rates are updated every 30 minutes from bonbast.com. 
                Final confirmed CIF prices and destination port are provided via WhatsApp only.
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Jahrom Dates. All rights reserved.
          </p>
          <div className="text-sm text-gray-400">
            <span className="font-medium text-gray-600">Contact:</span> +98 936 033 9494
          </div>
        </div>
      </div>
    </footer>
  );
};