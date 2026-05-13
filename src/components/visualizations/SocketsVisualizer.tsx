import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Server, MonitorSmartphone, ArrowRight, ArrowDown, ArrowUp, RefreshCw } from "lucide-react";

export function SocketsVisualizer() {
  const [step, setStep] = useState(0);

  const steps = [
    { label: "1. socket()", desc: "Create an endpoint for communication." },
    { label: "2. bind()", desc: "Assign an address/port (e.g., 6379)." },
    { label: "3. listen()", desc: "Mark the socket as passive (server)." },
    { label: "4. accept()", desc: "Block and wait for a client." },
    { label: "5. I/O", desc: "Read and write data." },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % steps.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/50 p-2 px-4 gap-2">
        <div className="flex items-center gap-2">
          {steps.map((s, i) => (
            <button
              key={i}
              onClick={() => setStep(i)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                step === i ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setStep((s) => (s + 1) % steps.length)}
          className="text-zinc-500 hover:text-zinc-300 p-1"
        >
          <RefreshCw size={14} />
        </button>
      </div>

      <div className="p-8 flex flex-col items-center justify-center min-h-[350px] relative">
        <div className="text-zinc-400 text-sm text-center mb-8 h-6">
          <p>{steps[step].desc}</p>
        </div>

        <div className="flex items-start justify-between w-full max-w-xl">
           {/* Client */}
           <div className="flex flex-col items-center gap-4 w-32">
             <div className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Client</div>
             <div className="w-20 h-20 bg-zinc-800/50 border border-zinc-700 rounded-xl flex flex-col items-center justify-center text-zinc-400">
               <MonitorSmartphone size={24} />
             </div>
             
             {step >= 3 && (
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] bg-red-900/20 text-red-400 px-2 py-1 border border-red-500/30 rounded">
                 connect()
               </motion.div>
             )}
             {step === 4 && (
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-[10px] bg-emerald-900/20 text-emerald-400 px-2 py-1 border border-emerald-500/30 rounded mt-2">
                 write("PING")
               </motion.div>
             )}
           </div>

           {/* Network Lines */}
           <div className="flex-1 flex flex-col items-center justify-center relative min-w-[150px] h-32">
              {step >= 3 && (
                 <motion.div 
                   initial={{ scaleX: 0, opacity: 0 }}
                   animate={{ scaleX: 1, opacity: 1 }}
                   transition={{ duration: 0.5 }}
                   className="w-full h-0.5 bg-zinc-700 absolute top-1/2 -translate-y-1/2 left-0 origin-left"
                 />
              )}
              {step === 3 && (
                 <motion.div 
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 20, opacity: 1 }}
                   transition={{ repeat: Infinity, duration: 1 }}
                   className="absolute top-1/2 -translate-y-1/2 text-red-500 bg-zinc-900 px-1"
                 >
                   SYN
                 </motion.div>
              )}
              {step === 4 && (
                 <motion.div 
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 40, opacity: 1 }}
                   transition={{ repeat: Infinity, duration: 1 }}
                   className="absolute top-1/2 -translate-y-1/2 text-emerald-500 bg-zinc-900 px-1 font-mono text-[10px]"
                 >
                   "PING"
                 </motion.div>
              )}
           </div>

           {/* Server (Redis) */}
           <div className="flex flex-col items-center gap-4 w-48">
             <div className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Redis Server</div>
             
             <div className="w-full border border-zinc-700 bg-zinc-800/20 rounded-xl p-4 flex flex-col items-center gap-3 relative">
                <div className="absolute -top-3 bg-zinc-900 px-2 text-[10px] text-zinc-500 border border-zinc-700 rounded-full">Kernel Space</div>
                
                {/* Listening Socket */}
                <motion.div 
                  className={`w-full flex justify-between items-center px-3 py-2 rounded border ${step >= 0 ? "border-blue-500/50 bg-blue-950/30" : "border-zinc-700 bg-zinc-800/50"}`}
                >
                   <span className="text-[10px] text-zinc-400">fd=3 (Listen)</span>
                   {step >= 1 && <span className="text-[10px] text-blue-400 font-mono">:6379</span>}
                </motion.div>
                
                {/* Connection Queue */}
                <div className={`w-full h-8 border border-zinc-700 border-dashed rounded flex flex-col items-center justify-center relative ${step >= 2 ? "opacity-100" : "opacity-30"}`}>
                   <span className="text-[8px] text-zinc-500 bg-zinc-900 px-1 absolute -top-2">Backlog Queue</span>
                   {step === 3 && (
                     <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex gap-1 animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-red-500"></div>
                     </motion.div>
                   )}
                </div>

                {/* Connected Socket */}
                {step >= 4 && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full flex justify-between items-center px-3 py-2 rounded border border-emerald-500/50 bg-emerald-950/30"
                  >
                     <span className="text-[10px] text-emerald-400">fd=4 (Client)</span>
                     <ArrowRight size={12} className="text-emerald-500" />
                  </motion.div>
                )}
             </div>
             
           </div>
        </div>
      </div>
    </div>
  );
}
