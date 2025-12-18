import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Anchor, CheckCircle } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 to-blue-900/40 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
            Direct Iranian Dates <br/>
            <span className="text-amber-400">For Indian Traders</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            Transparent CIF pricing for Mundra & Nhava Sheva. 
            Real-time exchange rates (Bonbast) and daily updated per-kg prices for Mazafati, Shahani, and Kabkab.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/prices" className="bg-amber-600 text-white px-6 py-3 rounded-md font-bold hover:bg-amber-700 transition flex items-center gap-2">
              View Current Prices <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="https://wa.me/989360339494" target="_blank" rel="noreferrer" className="bg-white/10 backdrop-blur text-white border border-white/20 px-6 py-3 rounded-md font-bold hover:bg-white/20 transition">
              Confirm via WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Anchor className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">CIF Mundra / Nhava Sheva</h3>
            <p className="text-sm text-gray-500">All prices include Cost, Insurance, and Freight. No hidden charges for standard ports.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Verified Exchange Rates</h3>
            <p className="text-sm text-gray-500">We use the Bonbast SELL rate updated every 30 minutes for accurate INR/Toman conversion.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="font-bold text-xl">kg</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Transparent Per Kg Pricing</h3>
            <p className="text-sm text-gray-500">Compare easily. We normalize all carton and pack prices to Per Kg rates for your convenience.</p>
          </div>
        </div>
      </div>
    </div>
  );
};