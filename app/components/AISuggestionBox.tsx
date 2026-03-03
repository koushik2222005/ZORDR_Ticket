"use client";
import React, { useState } from 'react';
import { Sparkles, BrainCircuit, CheckCircle2, RefreshCw } from 'lucide-react';

export default function AISuggestionBox({ description }: { description: string }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const fetchSolution = async () => {
    setLoading(true);
    // Mimics the API call to your /api/ai-assistant route
    setTimeout(() => {
      setResult("Verified 32 historical tickets with similar patterns. Recommended Action: The 'TLS Handshake' error in this region is typically caused by a mismatch in the MTU settings on the branch router. Set MTU to 1350.");
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="bg-white h-full flex flex-col">
      <div className="p-5 border-b flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
          <BrainCircuit className="text-purple-600" size={18} />
          Solution Engine
        </div>
        <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-bold uppercase">v2.0 Beta</span>
      </div>

      <div className="flex-1 p-5 space-y-4">
        {!result && !loading && (
          <div className="text-center py-10">
            <Sparkles className="mx-auto text-slate-300 mb-3" size={32} />
            <p className="text-xs text-slate-500">Click below to analyze historical solutions for this ticket.</p>
          </div>
        )}

        {loading && (
          <div className="space-y-3">
            <div className="h-4 bg-slate-100 animate-pulse rounded w-3/4"></div>
            <div className="h-4 bg-slate-100 animate-pulse rounded w-full"></div>
            <div className="h-4 bg-slate-100 animate-pulse rounded w-5/6"></div>
          </div>
        )}

        {result && (
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 animate-in fade-in slide-in-from-bottom-2">
            <div className="flex items-center gap-2 text-green-600 mb-2 font-bold text-[10px] uppercase">
              <CheckCircle2 size={14} /> Recommended Fix
            </div>
            <p className="text-sm text-slate-700 leading-relaxed italic">"{result}"</p>
          </div>
        )}
      </div>

      <div className="p-5 bg-slate-50 border-t">
        <button
          onClick={fetchSolution}
          disabled={loading}
          className="w-full bg-slate-900 text-white py-3 rounded-lg text-sm font-semibold hover:bg-slate-800 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {loading ? <RefreshCw size={16} className="animate-spin" /> : <Sparkles size={16} />}
          {result ? "Recalculate Solution" : "Generate Solution"}
        </button>
      </div>
    </div>
  );
}