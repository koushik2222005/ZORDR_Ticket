"use client";
// ...existing code...
 import KanbanBoard from './components/KanbanBoard';

import React, { useState, useEffect } from 'react';
import { Plus, LayoutDashboard, Filter, Search, Loader2 } from 'lucide-react';
// Using relative paths to fix the "Cannot find module" error in your screenshots

import CreateTicketModal from './components/CreateTicketModal';

export default function Dashboard() {
  const [showModal, setShowModal] = useState(false);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all tickets from your PostgreSQL database via the API
  const fetchTickets = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/tickets');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      // Ensure we extract the tickets array from the response object
      setTickets(data.tickets || []);
    } catch (error) {
      console.error("Error loading tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  // Load tickets immediately when the page opens
  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      {/* Header with ZORDR IT Branding */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-blue-600 font-bold text-sm mb-1 uppercase tracking-wider">
            <LayoutDashboard size={16} />
            <span>ZORDR IT Operations</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">Project Board</h1>
          <p className="text-slate-500 text-sm mt-1">
            Tracking tickets by Manager and Assigned Engineer.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search Bar for filtering tickets */}
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by ID or Manager..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none w-64 shadow-sm"
            />
          </div>
          
          <button 
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 hover:bg-blue-700 shadow-md transition-all font-bold text-sm"
          >
            <Plus size={18} /> Raise Ticket
          </button>
        </div>
      </header>

      <hr className="mb-8 border-slate-200" />

      {/* Main Kanban Columns (To Do, In Progress, Done) */}
      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 text-slate-400">
          <Loader2 className="animate-spin mb-2" size={32} />
          <p className="text-sm font-medium">Syncing with database...</p>
        </div>
      ) : (
        <KanbanBoard initialTickets={tickets} onUpdate={fetchTickets} />
      )}

      {/* Modal for creating a new ticket with Manager Name and Assignee */}
      {showModal && (
        <CreateTicketModal 
          onClose={() => setShowModal(false)} 
          refresh={() => {
            setShowModal(false);
            fetchTickets(); // Automatically refresh board after creation
          }} 
        />
      )}
    </div>
  );
}