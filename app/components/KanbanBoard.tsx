"use client";

import React from 'react';
// Using relative path to ensure the TicketCard is found even if @/ alias fails
import TicketCard from './TicketCard';

// 1. Define the Ticket Structure (Matches your Prisma Schema)
interface Ticket {
  id: string;
  title: string;
  description: string;
  managerName: string;
  assignee: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
}

// 2. Define the Props the Board receives from page.tsx
interface KanbanBoardProps {
  initialTickets: Ticket[];
  onUpdate: () => void;
}

export default function KanbanBoard({ initialTickets, onUpdate }: KanbanBoardProps) {
  // Define the three columns requested for your IT project
  const columns: Ticket['status'][] = ['TODO', 'IN_PROGRESS', 'DONE'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map((columnStatus) => (
        <div 
          key={columnStatus} 
          className="flex flex-col bg-slate-100/50 rounded-xl p-4 min-h-[70vh] border border-slate-200"
        >
          {/* Column Header */}
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="font-bold text-slate-600 text-xs uppercase tracking-widest">
              {columnStatus.replace('_', ' ')}
            </h2>
            <span className="bg-slate-200 text-slate-500 text-[10px] px-2 py-0.5 rounded-full font-bold">
              {initialTickets.filter(t => t.status === columnStatus).length}
            </span>
          </div>

          {/* Tickets List */}
          <div className="flex-1 space-y-4">
            {initialTickets
              .filter((ticket) => ticket.status === columnStatus)
              .map((ticket) => (
                <TicketCard key={ticket.id} ticket={ticket} onUpdate={onUpdate} />
              ))}
            
            {/* Empty State UI */}
            {initialTickets.filter(t => t.status === columnStatus).length === 0 && (
              <div className="border-2 border-dashed border-slate-200 rounded-lg h-24 flex items-center justify-center text-slate-400 text-xs">
                No tickets in {columnStatus.toLowerCase()}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}