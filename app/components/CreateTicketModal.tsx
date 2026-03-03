"use client";
import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function CreateTicketModal({ onClose, refresh }: { onClose: () => void, refresh: () => void }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    managerName: '',
    assignee: 'Unassigned',
    priority: 'MEDIUM'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/tickets', {
      method: 'POST',
      body: JSON.stringify(formData),
    });
    refresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[500px] shadow-2xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Raise New IT Ticket</h2>
          <X className="cursor-pointer" onClick={onClose} />
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            className="w-full border p-2 rounded" 
            placeholder="Ticket Title" 
            onChange={e => setFormData({...formData, title: e.target.value})}
            required 
          />
          <textarea 
            className="w-full border p-2 rounded h-24" 
            placeholder="Issue Description" 
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
          <div className="grid grid-cols-2 gap-4">
            <input 
              className="border p-2 rounded" 
              placeholder="Manager Name" 
              onChange={e => setFormData({...formData, managerName: e.target.value})}
              required
            />
            <input 
              className="border p-2 rounded" 
              placeholder="Assign To" 
              onChange={e => setFormData({...formData, assignee: e.target.value})}
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">
            Create Ticket
          </button>
        </form>
      </div>
    </div>
  );
}