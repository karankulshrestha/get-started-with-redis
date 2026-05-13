import { motion } from "motion/react";
import { useState } from "react";
import { FastForward, Search, Layers } from "lucide-react";

export function SkipListVisualizer() {
  const [activeTab, setActiveTab] = useState<"linked" | "skiplist">("linked");
  const [searchTarget, setSearchTarget] = useState<number | null>(null);

  const nodes = [10, 25, 31, 45, 59, 72, 85];
  
  // Highlighting logic for visualization
  const getLinkedPath = (target: number) => {
    return nodes.filter(n => n <= target);
  };
  
  const getSkipPath = (target: number) => {
    // Simplified skiplist path
    if (target === 72) return [10, 45, 72];
    if (target === 31) return [10, 25, 31];
    return [10];
  };

  const currentPath = searchTarget 
    ? (activeTab === "linked" ? getLinkedPath(searchTarget) : getSkipPath(searchTarget))
    : [];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/50 p-2 px-4 gap-2">
         <div className="flex gap-2">
            <button 
                onClick={() => { setActiveTab("linked"); setSearchTarget(null); }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${activeTab === "linked" ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"}`}
            >
                1. Standard Linked List
            </button>
            <button 
                onClick={() => { setActiveTab("skiplist"); setSearchTarget(null); }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${activeTab === "skiplist" ? "bg-zinc-800 text-zinc-100" : "text-zinc-500 hover:text-zinc-300"}`}
            >
                2. Skip List
            </button>
         </div>
         <div className="flex gap-2 items-center">
            <span className="text-xs text-zinc-500">Search for:</span>
            <button onClick={() => setSearchTarget(31)} className="px-2 py-1 text-[10px] bg-blue-900/40 text-blue-400 border border-blue-500/30 rounded hover:bg-blue-900/60">31</button>
            <button onClick={() => setSearchTarget(72)} className="px-2 py-1 text-[10px] bg-red-900/40 text-red-400 border border-red-500/30 rounded hover:bg-red-900/60">72</button>
         </div>
      </div>

      <div className="p-8 flex flex-col items-center justify-center min-h-[300px] overflow-x-auto relative">
        <p className="text-zinc-400 text-sm text-center mb-12 absolute top-6">
          {activeTab === "linked" 
            ? "O(N) Search: You must traverse every single node one by one." 
            : "O(log N) Search: Fast lanes allow skipping over multiple nodes."}
        </p>

        {activeTab === "linked" ? (
           <div className="flex items-center gap-4 mt-8">
              {nodes.map((n, i) => (
                  <div key={i} className="flex items-center gap-4">
                      <motion.div 
                        initial={{ scale: 0.9 }}
                         animate={{ 
                            scale: currentPath.includes(n) ? 1.1 : 1,
                            borderColor: currentPath.includes(n) ? (n === searchTarget ? "#ef4444" : "#eab308") : "#3f3f46",
                            backgroundColor: currentPath.includes(n) ? (n === searchTarget ? "#7f1d1d" : "#713f12") : "transparent"
                         }}
                         className="w-12 h-12 rounded border-2 flex items-center justify-center font-mono text-zinc-200 transition-colors duration-300"
                      >
                         {n}
                      </motion.div>
                      {i < nodes.length - 1 && (
                          <div className={`h-0.5 w-8 ${currentPath.includes(nodes[i+1]) ? "bg-yellow-500" : "bg-zinc-700"} transition-colors duration-300 relative`}>
                             <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 ${currentPath.includes(nodes[i+1]) ? "border-yellow-500" : "border-zinc-700"} border-t-2 border-r-2 rotate-45 transform origin-center transition-colors duration-300`} />
                          </div>
                      )}
                  </div>
              ))}
           </div>
        ) : (
           <div className="flex flex-col gap-6 mt-12 relative w-full max-w-3xl justify-center items-center">
              
              {/* L3 */}
              <div className="flex items-center absolute top-[-60px] left-8 w-[500px]">
                  <motion.div 
                     animate={{ borderColor: currentPath.includes(10) ? "#eab308" : "#3f3f46", backgroundColor: currentPath.includes(10) ? "#713f12" : "#27272a" }}
                     className="w-10 h-10 rounded border-2 flex items-center justify-center font-mono text-xs text-zinc-300 z-10"
                  >10</motion.div>
                  <div className={`h-0.5 w-[210px] ${searchTarget === 72 ? "bg-yellow-500 z-0" : "bg-zinc-700 z-0"}`} />
                  <motion.div 
                     animate={{ borderColor: currentPath.includes(45) && searchTarget === 72 ? "#eab308" : "#3f3f46", backgroundColor: currentPath.includes(45) && searchTarget === 72 ? "#713f12" : "#27272a" }}
                     className="w-10 h-10 rounded border-2 flex items-center justify-center font-mono text-xs text-zinc-300 z-10"
                  >45</motion.div>
                  <div className={`h-0.5 w-[210px] ${searchTarget === 72 ? "bg-yellow-500" : "bg-zinc-700"}`} />
                  <motion.div 
                     animate={{ borderColor: searchTarget === 72 ? "#ef4444" : "#3f3f46", backgroundColor: searchTarget === 72 ? "#7f1d1d" : "#27272a" }}
                     className="w-10 h-10 rounded border-2 flex items-center justify-center font-mono text-xs text-zinc-300 z-10"
                  >72</motion.div>
              </div>

               {/* L2 */}
              <div className="flex items-center absolute top-[-10px] left-8 w-[500px]">
                  <motion.div 
                     animate={{ borderColor: currentPath.includes(10) ? "#eab308" : "#3f3f46", backgroundColor: currentPath.includes(10) ? "#713f12" : "#27272a" }}
                     className="w-10 h-10 rounded border-2 flex items-center justify-center font-mono text-xs text-zinc-300 z-10"
                  >10</motion.div>
                  <div className={`h-0.5 w-[140px] ${searchTarget === 31 ? "bg-yellow-500" : "bg-zinc-700"}`} />
                  <motion.div 
                     animate={{ borderColor: currentPath.includes(31) ? (searchTarget === 31 ? "#ef4444" : "#eab308") : "#3f3f46", backgroundColor: currentPath.includes(31) ? (searchTarget === 31 ? "#7f1d1d" : "#713f12") : "#27272a" }}
                     className="w-10 h-10 rounded border-2 flex items-center justify-center font-mono text-xs text-zinc-300 z-10"
                  >31</motion.div>
                  <div className="h-0.5 w-[50px] bg-zinc-700" />
                  <motion.div 
                     animate={{ borderColor: currentPath.includes(45) && searchTarget === 72 ? "#eab308" : "#3f3f46", backgroundColor: currentPath.includes(45) && searchTarget === 72 ? "#713f12" : "#27272a" }}
                     className="w-10 h-10 rounded border-2 flex items-center justify-center font-mono text-xs text-zinc-300 z-10"
                  >45</motion.div>
              </div>

              {/* L1 */}
              <div className="flex items-center gap-[30px] absolute top-[40px] left-8">
                 {nodes.map((n, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <motion.div 
                          animate={{ 
                                borderColor: n === searchTarget ? "#ef4444" : (currentPath.includes(n) ? "#eab308" : "#3f3f46"), 
                                backgroundColor: n === searchTarget ? "#7f1d1d" : (currentPath.includes(n) ? "#713f12" : "transparent") 
                          }}
                          className="w-10 h-10 rounded border-2 flex items-center justify-center font-mono text-xs text-zinc-200 z-10"
                        >{n}</motion.div>
                    </div>
                 ))}
                 
                 {/* Connectors for L1 */}
                 {nodes.map((n, i) => i < nodes.length - 1 && (
                     <div key={`c${i}`} className={`h-0.5 w-[30px] absolute ${searchTarget === 31 && n >= 10 && n < 31 ? 'bg-yellow-500' : 'bg-zinc-700'}`} style={{ left: 40 + i * 70, top: 20 }} />
                 ))}
              </div>
           </div>
        )}
      </div>
    </div>
  );
}
