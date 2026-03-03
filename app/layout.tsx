import "./globals.css";
import { Ticket, LayoutDashboard, Settings, BrainCircuit } from "lucide-react";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex h-screen bg-slate-50">
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col p-4">
          <div className="flex items-center gap-2 font-bold text-white text-xl mb-8 px-2">
            <div className="bg-blue-600 p-1 rounded"><Ticket size={20} /></div>
            ZORDR IT
          </div>
          <nav className="flex-1 space-y-2">
            <Link href="/" className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-md transition-colors">
              <LayoutDashboard size={18}/> Board
            </Link>
            <div className="pt-4 pb-2 px-3 text-xs font-semibold text-slate-500 uppercase">AI Intelligence</div>
            <div className="flex items-center gap-3 px-3 py-2 text-purple-400 cursor-not-allowed">
              <BrainCircuit size={18}/> Training Hub
            </div>
          </nav>
          <div className="border-t border-slate-800 pt-4">
            <div className="flex items-center gap-3 px-3 py-2 hover:bg-slate-800 rounded-md cursor-pointer">
              <Settings size={18}/> Settings
            </div>
          </div>
        </aside>
        <main className="flex-1 overflow-auto">{children}</main>
      </body>
    </html>
  );
}