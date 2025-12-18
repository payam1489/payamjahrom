import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Navigate } from 'react-router-dom';
import { LogOut, Save, Activity, Eye, EyeOff } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    isAdmin, 
    logoutAdmin, 
    products, 
    updateProductPrice, 
    toggleProductStatus,
    auditLogs
  } = useStore();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(0);

  if (!isAdmin) return <Navigate to="/admin" replace />;

  const startEdit = (id: string, currentPrice: number) => {
    setEditingId(id);
    setTempPrice(currentPrice);
  };

  const saveEdit = (id: string) => {
    updateProductPrice(id, tempPrice);
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-slate-800 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <h1 className="font-bold text-xl">Admin Dashboard</h1>
        <button 
          onClick={logoutAdmin}
          className="text-sm bg-slate-700 hover:bg-slate-600 px-3 py-2 rounded flex items-center gap-2 transition"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-3 gap-8">
        
        {/* Product Management */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            Product Pricing (INR)
          </h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Product SKU</th>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Spec</th>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Price (INR)</th>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{p.sku}</div>
                      <div className="text-xs text-gray-500">{p.name}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{p.packagingSpec}</td>
                    <td className="px-6 py-4">
                      {editingId === p.id ? (
                        <input 
                          type="number" 
                          value={tempPrice}
                          onChange={(e) => setTempPrice(parseFloat(e.target.value))}
                          className="w-24 px-2 py-1 border border-blue-400 rounded focus:ring-2 focus:ring-blue-200 outline-none"
                        />
                      ) : (
                        <span className="font-mono">₹{p.priceINR}</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => toggleProductStatus(p.id)}
                        className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                      >
                         {p.isActive ? <Eye className="w-3 h-3"/> : <EyeOff className="w-3 h-3"/>}
                         {p.isActive ? 'Active' : 'Hidden'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {editingId === p.id ? (
                        <div className="flex gap-2">
                           <button onClick={() => saveEdit(p.id)} className="text-green-600 hover:text-green-800"><Save className="w-4 h-4"/></button>
                           <button onClick={() => setEditingId(null)} className="text-gray-400 hover:text-gray-600">X</button>
                        </div>
                      ) : (
                        <button onClick={() => startEdit(p.id, p.priceINR)} className="text-blue-600 hover:underline">Edit</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Log */}
        <div className="space-y-6">
           <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-gray-500"/> Audit Log
          </h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-[500px] overflow-y-auto p-4">
            {auditLogs.length === 0 ? (
              <div className="text-center text-gray-400 mt-10">No activity recorded yet.</div>
            ) : (
              <div className="space-y-4">
                {auditLogs.map(log => (
                  <div key={log.id} className="border-b border-gray-100 pb-3 last:border-0">
                    <p className="text-sm font-semibold text-gray-800">{log.action}</p>
                    <p className="text-xs text-gray-600 mt-1">{log.details}</p>
                    <div className="flex justify-between mt-2 text-[10px] text-gray-400">
                      <span>{log.user}</span>
                      <span>{new Date(log.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};