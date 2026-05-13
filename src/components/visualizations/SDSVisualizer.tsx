import { motion } from "motion/react";
import { useState } from "react";

export function SDSVisualizer() {
  const [activeTab, setActiveTab] = useState<"cstring" | "sds">("cstring");

  const stringContent = "Redis";
  const cstringArray = [...stringContent.split(""), "\\0"]; // standard C
  const sdsArray = [...stringContent.split(""), "\\0", "", ""]; // SDS with extra capacity

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
      <div className="flex items-center border-b border-zinc-800 bg-zinc-950/50">
         <button 
            onClick={() => setActiveTab("cstring")}
            className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${activeTab === "cstring" ? "text-zinc-100 border-red-500 bg-zinc-900" : "text-zinc-500 border-transparent hover:text-zinc-300"}`}
         >
            Standard C String
         </button>
         <button 
            onClick={() => setActiveTab("sds")}
            className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors border-b-2 ${activeTab === "sds" ? "text-zinc-100 border-red-500 bg-zinc-900" : "text-zinc-500 border-transparent hover:text-zinc-300"}`}
         >
            Redis SDS
         </button>
      </div>

      <div className="p-8 flex flex-col items-center justify-center min-h-[300px]">
        {activeTab === "cstring" ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-6"
          >
             <p className="text-zinc-400 text-sm max-w-sm text-center">
                A standard C string is just a pointer to a sequence of characters, ending with a null terminator. Finding length requires O(N) iteration.
             </p>
             <div className="flex items-center gap-1">
                <div className="text-xs font-mono text-zinc-500 mb-8 mr-4 self-end">char* -&gt;</div>
                {cstringArray.map((char, i) => (
                    <div key={i} className={`w-12 h-14 flex flex-col rounded ${char === "\\0" ? "bg-red-950/40 border-red-500/30" : "bg-zinc-800 border-zinc-700"} border relative group`}>
                         <div className="text-[9px] text-zinc-500 uppercase text-center pt-1 border-b border-zinc-700/50 pb-1">
                            {i}
                         </div>
                         <div className={`flex-1 flex items-center justify-center font-mono ${char === "\\0" ? "text-red-400 text-xs font-bold" : "text-zinc-200"}`}>
                            {char}
                         </div>
                         {/* Hover info */}
                         {char === "\\0" && (
                             <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-red-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                Null Terminator
                             </div>
                         )}
                    </div>
                ))}
             </div>
          </motion.div>
        ) : (
          <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="flex flex-col items-center gap-6"
          >
             <p className="text-zinc-400 text-sm max-w-sm text-center">
                SDS prepends a metadata header to the character array. This gives O(1) length lookups and binary safety.
             </p>
             <div className="flex items-center gap-1">
                {/* SDS Header */}
                <div className="flex gap-1 mr-4 bg-blue-950/20 p-2 rounded-lg border border-blue-900/30 relative">
                    <div className="absolute -top-6 left-0 text-[10px] text-blue-400 font-bold uppercase tracking-wider">Header (sdshdr8)</div>
                    <div className="w-16 h-14 bg-blue-900/20 border border-blue-500/30 rounded flex flex-col">
                         <div className="text-[9px] text-blue-400/70 center pt-1 text-center border-b border-blue-500/20">len</div>
                         <div className="flex-1 flex items-center justify-center font-mono text-blue-300">5</div>
                    </div>
                    <div className="w-16 h-14 bg-blue-900/20 border border-blue-500/30 rounded flex flex-col">
                         <div className="text-[9px] text-blue-400/70 center pt-1 text-center border-b border-blue-500/20">alloc</div>
                         <div className="flex-1 flex items-center justify-center font-mono text-blue-300">8</div>
                    </div>
                    <div className="w-16 h-14 bg-blue-900/20 border border-blue-500/30 rounded flex flex-col">
                         <div className="text-[9px] text-blue-400/70 center pt-1 text-center border-b border-blue-500/20">flags</div>
                         <div className="flex-1 flex items-center justify-center font-mono text-blue-400/50 text-[10px]">SDS_TYPE_8</div>
                    </div>
                </div>

                <div className="text-xs font-mono text-zinc-500 mb-8 mr-4 self-end">char* -&gt;</div>

                {/* Character Array */}
                <div className="flex gap-1 relative">
                    <div className="absolute -top-6 left-0 text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Payload (buf)</div>
                    {sdsArray.map((char, i) => (
                        <div key={i} className={`w-12 h-14 flex flex-col rounded ${char === "\\0" ? "bg-red-950/40 border-red-500/30" : char === "" ? "bg-zinc-800/30 border-dashed border-zinc-700/50" : "bg-zinc-800 border-zinc-700"} border relative group`}>
                             <div className="text-[9px] text-zinc-500 uppercase text-center pt-1 border-b border-zinc-700/50 pb-1">
                                {i}
                             </div>
                             <div className={`flex-1 flex items-center justify-center font-mono ${char === "\\0" ? "text-red-400 text-xs font-bold" : "text-zinc-200"}`}>
                                {char}
                             </div>
                        </div>
                    ))}
                </div>
             </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
