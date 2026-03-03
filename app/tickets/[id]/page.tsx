"use client";
import React, { useState } from 'react';
import { Sparkles, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';

export default function TicketDetail({ params }: { params: { id: string } }) {
  const [aiResponse, setAiResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const getAISolution = async () => {
    setIsLoading(true);
    const res = await fetch('/api/ai-assistant', {
      method: 'POST',
      body: JSON.stringify({ ticketId: params.id, description: "VPN connection timeout issues reported in Mumbai region." })
    });
    const data = await res.json();
    setAiResponse(data.suggestion);
    setIsLoading(false);
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 p-8 overflow-y-auto">
        <Link href="/" className="flex items-center gap-2 text-slate-500 text-sm mb-6 hover:text-blue-600">
          <ArrowLeft size={16} /> Back to Board
        </Link>
        <div className="max-w-3xl">
          <span className="text-blue-600 font-bold text-sm">INFRASTRUCTURE / {params.id}</span>
          <h1 className="text-3xl font-bold mt-2 mb-6">VPN Connection timeout Mumbai</h1>
          <div className="prose border-t pt-6">
            <h4 className="text-slate-800 font-bold mb-2">Description</h4>
            <p className="text-slate-600 leading-relaxed">
              Users are unable to maintain a stable connection to the Mumbai gateway. 
              Logs indicate a TLS handshake failure occurring every 15 minutes.
            </p>
          </div>
        </div>
      </div>

      <aside className="w-[400px] border-l bg-white flex flex-col">
        <div className="p-6 border-b flex items-center gap-2 font-bold text-purple-600">
          <Sparkles size={20} /> AI Solution Assistant
        </div>
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg border border-purple-100 text-sm text-slate-700">
            {isLoading ? "Consulting past ticket history..." : (aiResponse || "Click 'Generate' to see how the IT team solved this in the past.")}
          </div>
        </div>
        <div className="p-4 bg-slate-50 border-t">
          <button 
            onClick={getAISolution}
            disabled={isLoading}
            className="w-full bg-slate-900 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50"
          >
            Generate AI Solution
          </button>
        </div>
      </aside>
    </div>
  );
}