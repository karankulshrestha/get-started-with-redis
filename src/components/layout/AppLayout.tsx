import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Database } from "lucide-react";
import { Link } from "react-router-dom";

export function AppLayout() {
  return (
    <div className="flex h-screen bg-zinc-950 overflow-hidden">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-zinc-800 flex items-center px-6 shrink-0 bg-zinc-950/80 backdrop-blur-sm z-10 sticky top-0 justify-between">
          <div className="flex items-center gap-3">
             <div className="hidden md:flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-red-500/10 flex items-center justify-center border border-red-500/20 text-red-500">
                    <Database size={16} />
                </div>
                <h1 className="font-semibold text-sm tracking-tight hidden sm:block">Redis Internals Academy</h1>
             </div>
          </div>
          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-400">
             <Link to="/" className="hover:text-zinc-100 transition-colors">Dashboard</Link>
             <button className="hover:text-zinc-100 transition-colors">Docs</button>
             <div className="h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 ml-4"></div>
          </nav>
        </header>
        
        <main className="flex-1 overflow-y-auto">
          <div className="h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
