"use client";
import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Clock } from "lucide-react";

// 1️⃣ Match EXACT Ticket structure from KanbanBoard
interface Ticket {
  id: string;
  title: string;
  description: string;
  managerName: string;
  assignee: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
}

interface TicketCardProps {
  ticket: Ticket;
  onUpdate: () => void;
}

export default function TicketCard({
  ticket,
  onUpdate,
}: TicketCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: ticket.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // Priority Styling
  const priorityColor =
    ticket.priority === "URGENT"
      ? "bg-red-100 text-red-600"
      : ticket.priority === "HIGH"
      ? "bg-orange-100 text-orange-600"
      : ticket.priority === "MEDIUM"
      ? "bg-yellow-100 text-yellow-600"
      : "bg-blue-100 text-blue-600";

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white p-4 rounded-md shadow-sm border border-slate-200 hover:border-blue-400 cursor-grab active:cursor-grabbing transition-all mb-3"
    >
      <div className="flex justify-between items-start mb-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase">
          {ticket.id}
        </span>

        <span
          className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${priorityColor}`}
        >
          {ticket.priority}
        </span>
      </div>

      <p className="text-sm font-medium text-slate-800 line-clamp-2">
        {ticket.title}
      </p>

      <div className="mt-2 text-xs text-slate-500">
        Assigned to: {ticket.assignee}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-50 flex items-center gap-2 text-slate-400">
        <Clock size={12} />
        <span className="text-[10px]">Updated recently</span>
      </div>
    </div>
  );
}