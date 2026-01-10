import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Leaf,
  Factory,
  ShieldCheck,
  Activity,
  Globe,
  Zap,
  Database,
} from "lucide-react";

function App() {
  const [totalCarbon, setTotalCarbon] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const resTotal = await axios.get(
          "http://localhost:5000/components/total/1"
        );
        setTotalCarbon(resTotal.data.total_carbon_kg || 0);
        setLoading(false);
      } catch (err) {
        console.error(
          "Backend unreachable. Ensure server is running on port 5000."
        );
        setLoading(false);
      }
    };
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-emerald-100">
      {/* Top Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 px-8 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-emerald-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-800">
              ECO<span className="text-emerald-600">TRACK</span>
            </span>
          </div>
          <div className="flex gap-6 text-sm font-medium text-slate-500">
            <button className="hover:text-emerald-600 transition-colors">
              Supply Chain
            </button>
            <button className="hover:text-emerald-600 transition-colors">
              Audits
            </button>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-emerald-700 transition-colors">
              Export Passport
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-10">
        {/* Hero Section */}
        <div className="mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-2">
            Sustainability Passport
          </h2>
          <p className="text-slate-500 text-lg">
            Product ID: #SF-2026-001 | Last Verified: Today
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Zap className="text-emerald-600 w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              Aggregate Carbon
            </p>
            <p className="text-4xl font-black text-slate-900 mt-1">
              {loading ? "..." : totalCarbon}{" "}
              <span className="text-lg font-medium text-slate-400">
                kg CO2e
              </span>
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Globe className="text-blue-600 w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              Supply Depth
            </p>
            <p className="text-4xl font-black text-slate-900 mt-1">
              Tier 2{" "}
              <span className="text-lg font-medium text-slate-400">
                Visibility
              </span>
            </p>
          </div>

          <div className="bg-emerald-900 p-6 rounded-3xl shadow-xl text-white relative overflow-hidden">
            <ShieldCheck className="absolute right-[-10px] bottom-[-10px] w-32 h-32 text-emerald-800 opacity-50" />
            <p className="text-sm font-bold text-emerald-300 uppercase tracking-widest mb-4">
              Audit Status
            </p>
            <p className="text-3xl font-bold">Fully Verified</p>
            <p className="text-emerald-400 text-sm mt-2">
              All nodes comply with ISO 14067
            </p>
          </div>
        </div>

        {/* Component Breakdown Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <Database className="w-5 h-5 text-slate-400" /> Component
              Breakdown
            </h3>
            <button className="text-emerald-600 text-sm font-bold hover:underline">
              + Add Part
            </button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs uppercase text-slate-400 font-bold border-b border-slate-100">
                <th className="px-6 py-4">Node Name</th>
                <th className="px-6 py-4">Tier</th>
                <th className="px-6 py-4">Footprint</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <tr>
                <td className="px-6 py-4 font-bold text-slate-700">
                  Steel Frame (Parent)
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  Finished Product
                </td>
                <td className="px-6 py-4 font-mono font-bold">15.50 kg</td>
                <td className="px-6 py-4">
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-1 rounded-full font-black uppercase">
                    Verified
                  </span>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-bold text-slate-700">
                  Raw Iron (Child)
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">
                  Tier 1 Substrate
                </td>
                <td className="px-6 py-4 font-mono font-bold">10.20 kg</td>
                <td className="px-6 py-4">
                  <span className="bg-amber-100 text-amber-700 text-[10px] px-2 py-1 rounded-full font-black uppercase">
                    Pending
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default App;
