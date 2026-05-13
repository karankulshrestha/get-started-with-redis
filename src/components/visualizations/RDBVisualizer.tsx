import { motion } from "motion/react";
import { useState } from "react";
import { Database, FileArchive, ArrowRight, Save, Cpu } from "lucide-react";

export function RDBVisualizer() {
  const [step, setStep] = useState<0 | 1 | 2>(0);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
      <div className="flex items-center border-b border-zinc-800 bg-zinc-950/50 p-2 gap-2">
        <button
          onClick={() => setStep(0)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            step === 0 ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          1. Normal
        </button>
        <button
          onClick={() => setStep(1)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            step === 1 ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          2. fork()
        </button>
        <button
          onClick={() => setStep(2)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
            step === 2 ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          3. Copy-on-Write
        </button>
      </div>

      <div className="p-8 flex flex-col items-center justify-center min-h-[350px] relative">
        <div className="w-full max-w-md">
          {step === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6">
              <p className="text-zinc-400 text-sm text-center mb-4">
                Main Redis process handles all read/write operations and manages main memory.
              </p>
              <div className="flex items-center justify-center gap-8 w-full">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-24 h-24 bg-red-950/30 border border-red-500/50 rounded-xl flex flex-col items-center justify-center gap-2 shadow-lg shadow-red-500/10">
                    <Cpu className="text-red-400" />
                    <span className="text-xs font-bold text-red-400">PID 100</span>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">Main Process</span>
                </div>
                
                <ArrowRight className="text-zinc-600" />
                
                <div className="flex flex-col gap-1">
                  <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-1">RAM (Shared Pages)</div>
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono">Page A</div>
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono">Page B</div>
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono">Page C</div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6">
              <p className="text-zinc-400 text-sm text-center mb-4">
                Redis calls <code className="text-red-400 bg-red-950/30 px-1 py-0.5 rounded">fork()</code>. The OS creates a child process. Both point to the exact same memory pages (Read-Only). No RAM is duplicated yet!
              </p>
              <div className="flex justify-between w-full">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-red-950/30 border border-red-500/50 rounded-xl flex flex-col items-center justify-center gap-2">
                        <Cpu className="text-red-400" size={20} />
                        <span className="text-[10px] font-bold text-red-400">Main (PID 100)</span>
                      </div>
                      <div className="h-px w-8 bg-zinc-700"></div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-blue-950/30 border border-blue-500/50 rounded-xl flex flex-col items-center justify-center gap-2">
                        <Save className="text-blue-400" size={20} />
                        <span className="text-[10px] font-bold text-blue-400">BGSAVE (PID 101)</span>
                      </div>
                      <div className="h-px w-8 bg-zinc-700"></div>
                    </div>
                </div>

                <div className="flex flex-col gap-1 justify-center relative">
                  <div className="absolute -left-12 -top-6 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">RAM (Read-Only)</div>
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono opacity-80">Page A</div>
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono opacity-80">Page B</div>
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono opacity-80">Page C</div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6">
              <p className="text-zinc-400 text-sm text-center mb-4">
                The main process writes to <code className="text-red-400 bg-red-950/30 px-1 py-0.5 rounded">Page B</code>. The OS intercepts, copies it, and allows the write. The child still sees the untouched snapshot.
              </p>
              <div className="flex justify-between w-full">
                <div className="flex flex-col gap-4 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-red-950/30 border border-red-500/50 rounded-xl flex flex-col items-center justify-center gap-2">
                        <Cpu className="text-red-400" size={20} />
                        <span className="text-[10px] font-bold text-red-400">Main (Write)</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 bg-blue-950/30 border border-blue-500/50 rounded-xl flex flex-col items-center justify-center gap-2">
                        <Save className="text-blue-400" size={20} />
                        <span className="text-[10px] font-bold text-blue-400">BGSAVE (Read)</span>
                      </div>
                    </div>
                </div>

                <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2">
                   <svg width="100" height="150" viewBox="0 0 100 150" className="opacity-50">
                     <path d="M 0 30 C 50 30 50 30 100 30" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="4" />
                     <path d="M 0 30 C 50 30 50 75 100 75" fill="none" stroke="#ef4444" strokeWidth="2" />
                     
                     <path d="M 0 120 C 50 120 50 30 100 30" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="4" />
                     <path d="M 0 120 C 50 120 50 120 100 120" fill="none" stroke="#27272a" strokeWidth="2" strokeDasharray="4" />
                   </svg>
                </div>

                <div className="flex flex-col gap-1 justify-center z-10 relative">
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono opacity-80 mb-2">Page A (Shared)</div>
                  <div className="w-32 h-8 bg-red-900/30 border border-red-500/50 rounded flex items-center justify-center text-xs text-red-400 font-mono ring-2 ring-red-500/50">Page B' (New)</div>
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono opacity-50 mb-2">Page B (Old)</div>
                  <div className="w-32 h-8 bg-emerald-900/30 border border-emerald-500/50 rounded flex items-center justify-center text-xs text-emerald-400 font-mono opacity-80">Page C (Shared)</div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
