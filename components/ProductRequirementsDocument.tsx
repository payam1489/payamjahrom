import React from 'react';
import { 
  FileText, 
  Server, 
  Database, 
  Globe, 
  ShieldCheck, 
  DollarSign, 
  Layers,
  CheckCircle2,
  AlertCircle,
  Ship,
  Phone,
  Scale
} from 'lucide-react';

export const ProductRequirementsDocument: React.FC = () => {
  return (
    <div className="space-y-12">
      
      {/* Section A: Core Business Logic */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
          <FileText className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">A. Functional Requirements</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-5 rounded-lg border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-green-600"/> Exchange Rate Engine
            </h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
              <li><strong>Source:</strong> Bonbast.com (INR → Toman <u>SELL Rate</u>).</li>
              <li><strong>Frequency:</strong> Every 30 minutes (Background Job).</li>
              <li><strong>Storage:</strong> DECIMAL precision (e.g., 750.50).</li>
              <li><strong>Stale Data Logic:</strong>
                <ul className="pl-6 list-[square] mt-1 text-gray-600">
                   <li>Cache last successful fetch.</li>
                   <li><strong>Warning:</strong> Visible alert if data &gt; 2 hours old.</li>
                </ul>
              </li>
              <li><strong>UI:</strong> Show rate + "Last updated [Time]" in Header.</li>
            </ul>
          </div>
          
          <div className="bg-gray-50 p-5 rounded-lg border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Ship className="w-4 h-4 text-blue-600"/> Pricing Terms (CIF)
            </h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-700">
              <li><strong>Incoterm:</strong> CIF (Cost, Insurance, Freight) ONLY.</li>
              <li><strong>Default Ports:</strong>
                <ul className="pl-6 list-[square] mt-1 text-gray-600">
                  <li>Mundra Port, India</li>
                  <li>Nhava Sheva (JNPT), India</li>
                </ul>
              </li>
              <li><strong>Exceptions:</strong> Other ports confirmed via WhatsApp.</li>
            </ul>
          </div>

          <div className="bg-gray-50 p-5 rounded-lg border border-gray-100 md:col-span-2">
             <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Scale className="w-4 h-4 text-indigo-600"/> Product Catalog & Pricing Rules
             </h3>
             <div className="mb-4 text-sm bg-indigo-50 text-indigo-800 p-3 rounded border border-indigo-100">
                <strong>Display Rule:</strong> ALL prices must be displayed <u>Per Kilogram (Per Kg)</u> on the frontend to allow easy comparison. Admin enters INR price per unit, system calculates per kg display.
             </div>
             <div className="overflow-x-auto">
               <table className="min-w-full text-sm text-left text-gray-600">
                 <thead className="bg-gray-200 text-gray-700 font-bold">
                   <tr>
                     <th className="px-4 py-2">SKU Name</th>
                     <th className="px-4 py-2">Specification</th>
                     <th className="px-4 py-2">Price Handling</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-200">
                   {/* Mazafati SKUs */}
                   <tr>
                     <td className="px-4 py-2 font-medium">Mazafati Dates (5kg)</td>
                     <td className="px-4 py-2">5kg Carton (Loose/Telescopic)</td>
                     <td className="px-4 py-2">Derived Per Kg (Carton Price / 5)</td>
                   </tr>
                   <tr>
                     <td className="px-4 py-2 font-medium">Mazafati Dates (7kg)</td>
                     <td className="px-4 py-2">7kg Master Carton (12 × 600g packs)</td>
                     <td className="px-4 py-2">Derived Per Kg (Carton Price / 7.2)</td>
                   </tr>
                   
                   {/* Shahani SKUs */}
                   <tr>
                     <td className="px-4 py-2 font-medium">Shahani Dates (1.5kg)</td>
                     <td className="px-4 py-2">1.5kg Packaging</td>
                     <td className="px-4 py-2">Derived Per Kg (Package Price / 1.5)</td>
                   </tr>
                   <tr>
                     <td className="px-4 py-2 font-medium">Shahani Dates (2kg)</td>
                     <td className="px-4 py-2">2kg Packaging</td>
                     <td className="px-4 py-2">Derived Per Kg (Package Price / 2)</td>
                   </tr>
                   <tr>
                     <td className="px-4 py-2 font-medium">Shahani Dates (3kg)</td>
                     <td className="px-4 py-2">3kg Packaging</td>
                     <td className="px-4 py-2">Derived Per Kg (Package Price / 3)</td>
                   </tr>

                   {/* Kabkab SKU */}
                   <tr>
                     <td className="px-4 py-2 font-medium">Kabkab Dates</td>
                     <td className="px-4 py-2">Standard Export Grade</td>
                     <td className="px-4 py-2">Direct Per Kg</td>
                   </tr>
                 </tbody>
               </table>
             </div>
             <p className="mt-3 text-xs text-gray-500 italic">
               * Final full carton/package prices to be confirmed via WhatsApp. Admin enters prices in INR only.
             </p>
          </div>
        </div>
      </section>

      {/* Section B: UI/UX & Branding */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
          <Globe className="w-6 h-6 text-cyan-600" />
          <h2 className="text-xl font-bold text-gray-900">B. UI/UX & Branding</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4">
           <div className="p-4 border border-gray-200 rounded-lg">
             <h4 className="font-bold text-gray-900">Platform Identity</h4>
             <ul className="list-disc list-inside text-sm text-gray-600 mt-1 space-y-1">
                <li><strong>Type:</strong> Web Application (Mobile-first).</li>
                <li><strong>Language:</strong> English Only.</li>
                <li><strong>Domain:</strong> <code>jahromdates.com</code> visible in Header (clickable) & Footer.</li>
             </ul>
           </div>
           
           <div className="p-4 border border-gray-200 rounded-lg bg-green-50 border-green-200 md:col-span-2">
             <h4 className="font-bold text-gray-900 flex items-center gap-2">
               <Phone className="w-4 h-4" /> Persistent Call to Action
             </h4>
             <p className="text-sm text-gray-700 mt-2">
               A sticky or prominent CTA must be available on all pages:
             </p>
             <div className="mt-3 bg-white p-3 rounded border border-green-100 flex flex-col sm:flex-row items-center gap-4">
                <span className="text-green-600 font-bold text-lg">+98 936 033 9494</span>
                <a href="https://wa.me/989360339494" target="_blank" rel="noreferrer" className="text-sm bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition font-medium text-center">
                  Open WhatsApp for final CIF price confirmation
                </a>
             </div>
             <p className="text-xs text-gray-500 mt-2">Required for final confirmed prices and booking.</p>
           </div>
        </div>
      </section>

      {/* Section C: Technical Implementation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
          <Server className="w-6 h-6 text-indigo-600" />
          <h2 className="text-xl font-bold text-gray-900">C. Technical Architecture</h2>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <Database className="w-5 h-5 text-amber-600"/> Data Model
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold uppercase text-gray-500">Products Table</h4>
                  <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs overflow-x-auto mt-1">
{`id: UUID (PK)
sku: VARCHAR (e.g., 'shahani-2kg')
display_name: VARCHAR
price_inr: DECIMAL(10, 2) -- Admin Entry
is_active: BOOLEAN
updated_at: TIMESTAMP
updated_by: UUID`}
                  </pre>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-gray-500">Exchange Rates Table</h4>
                  <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs overflow-x-auto mt-1">
{`id: SERIAL (PK)
rate_inr_toman: DECIMAL(10, 2)
source: 'bonbast'
fetched_at: TIMESTAMP
status: 'success' | 'failed'`}
                  </pre>
                </div>
              </div>
            </div>

            <div className="p-6">
               <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <Layers className="w-5 h-5 text-purple-600"/> Background Jobs
              </h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p><strong>Target:</strong> bonbast.com (Parse INR <strong>SELL</strong> rate).</p>
                <p><strong>Frequency:</strong> Cron Job @ 30 mins.</p>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mt-2">
                  <h5 className="font-bold text-yellow-800 text-xs uppercase">Resilience Strategy</h5>
                  <ul className="list-disc list-inside text-xs text-yellow-800 mt-1">
                    <li>Use Puppeteer + Stealth for anti-bot bypass.</li>
                    <li>Retry 3x on failure.</li>
                    <li>Fallback to DB 'last_successful' rate if fetch fails.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section D: Security & Admin */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
          <ShieldCheck className="w-6 h-6 text-red-600" />
          <h2 className="text-xl font-bold text-gray-900">D. Admin & Security</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
           <div className="bg-white p-4 border border-gray-200 rounded shadow-sm">
             <h4 className="font-bold text-gray-900 mb-2">Admin Panel</h4>
             <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li><strong>Role:</strong> Single Super Admin.</li>
                <li><strong>Access:</strong> Email/Password Login.</li>
                <li><strong>Function:</strong> CRUD Product Prices (INR).</li>
                <li><strong>Audit:</strong> Log all price changes (Who, What, When).</li>
             </ul>
           </div>
           <div className="bg-white p-4 border border-gray-200 rounded shadow-sm">
             <h4 className="font-bold text-gray-900 mb-2">Security</h4>
             <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                <li>Rate Limiting (Login routes).</li>
                <li>JWT Session Management.</li>
                <li>Input Validation (Zod) - No negative prices.</li>
             </ul>
           </div>
        </div>
      </section>

      {/* Section E: Disclaimer */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
           <AlertCircle className="w-6 h-6 text-blue-600" />
           <h2 className="text-xl font-bold text-gray-900">E. Mandatory Legal Disclaimer</h2>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h4 className="text-sm font-bold text-blue-900 uppercase mb-2">Placement: Footer (All Pages) & Prices Section</h4>
          <p className="text-sm text-blue-800 italic leading-relaxed border-l-4 border-blue-400 pl-4 py-1">
            "All prices displayed are indicative and based on CIF terms for Mundra and Nhava Sheva ports. 
            Exchange rates are updated every 30 minutes from bonbast.com. 
            Final confirmed CIF prices and destination port are provided via WhatsApp only."
          </p>
        </div>
      </section>

    </div>
  );
};