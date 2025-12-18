import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { RefreshCw, AlertTriangle } from 'lucide-react';

export const Header: React.FC = () => {
  const { exchangeRate } = useStore();
  const location = useLocation();

  const isStale = (new Date().getTime() - new Date(exchangeRate.lastUpdated).getTime()) > 1000 * 60 * 60 * 2; // > 2 hours

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      {/* Top Bar for Exchange Rate */}
      <div className="bg-slate-900 text-white px-4 py-2 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Exchange Rate (Bonbast SELL):</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-green-400">1 INR = {exchangeRate.inrToToman.toFixed(1)} Toman</span>
              <span className="text-[10px] text-slate-500 hidden sm:inline-block">
                (Raw: {(exchangeRate.inrToToman * 10).toLocaleString()} Rial)
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
             {isStale && (
               <span className="flex items-center gap-1 text-orange-400 font-bold animate-pulse">
                 <AlertTriangle className="w-3 h-3" /> Data Stale
               </span>
             )}
            <span className="text-slate-400 hidden sm:inline">Last updated:</span>
            <span className="text-slate-300">
              {new Date(exchangeRate.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-amber-600 rounded-md flex items-center justify-center text-white font-bold text-lg group-hover:bg-amber-700 transition">J</div>
          <span className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-amber-700 transition">jahromdates.com</span>
        </Link>
        
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link to="/" className={`${location.pathname === '/' ? 'text-amber-600' : 'text-gray-500 hover:text-gray-900'}`}>Home</Link>
          <Link to="/prices" className={`${location.pathname === '/prices' ? 'text-amber-600' : 'text-gray-500 hover:text-gray-900'}`}>Current Prices</Link>
          <Link to="/calculator" className={`${location.pathname === '/calculator' ? 'text-amber-600' : 'text-gray-500 hover:text-gray-900'}`}>Calculator</Link>
        </nav>

        <Link to="/admin" className="text-xs text-gray-400 hover:text-gray-600">
          Admin
        </Link>
      </div>
    </header>
  );
};