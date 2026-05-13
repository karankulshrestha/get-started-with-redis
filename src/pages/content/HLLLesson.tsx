import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, ArrowRight, Zap, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useState } from "react";

function HLLVisualizer() {
   const [elements, setElements] = useState<number>(0);
   const [registers, setRegisters] = useState(new Array(8).fill(0));

   const addRandomElement = () => {
       // Simulate leading zeros of a random hash
       // Probability: P(k zeros) = (1/2)^k
       let zeros = 1;
       while(Math.random() < 0.5 && zeros < 5) zeros++;
       
       // Pick a random register (0-7)
       const regIndex = Math.floor(Math.random() * 8);

       setRegisters(prev => {
           const next = [...prev];
           // Only update if the new leading zeros count is higher
           if (zeros > next[regIndex]) {
               next[regIndex] = zeros;
           }
           return next;
       });
       setElements(e => e + 1);
   };

   // Harmonic mean formula for HLL estimation (simplified)
   const sum = registers.reduce((acc, val) => acc + Math.pow(2, -val), 0);
   const estimate = sum === 0 ? 0 : Math.round((0.7 * 8 * 8) / sum);

   return (
       <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col">
           
           <div className="flex justify-between items-end mb-8 border-b border-zinc-800 pb-4">
              <div>
                 <div className="text-xs font-bold uppercase text-zinc-500 mb-1">Actual Elements Added</div>
                 <div className="text-3xl font-mono text-zinc-100">{elements}</div>
              </div>
              <div className="text-right">
                 <div className="text-xs font-bold uppercase text-blue-500 mb-1">HyperLogLog Estimate</div>
                 <div className="text-3xl font-mono text-blue-400">~{estimate}</div>
              </div>
           </div>

           <div className="text-xs font-bold uppercase text-zinc-500 mb-4">M Registers (Storing Max Leading Zeros)</div>
           <div className="grid grid-cols-4 gap-2 mb-8">
               {registers.map((r, i) => (
                   <div key={i} className="bg-zinc-800 rounded p-3 flex flex-col items-center justify-center border border-zinc-700/50">
                       <span className="text-[10px] text-zinc-500 font-mono mb-1">R[{i}]</span>
                       <span className="text-xl font-mono text-emerald-400">{r}</span>
                   </div>
               ))}
           </div>

           <button 
              onClick={addRandomElement}
              className="bg-blue-600/20 text-blue-400 border border-blue-500/30 font-semibold py-3 rounded-lg hover:bg-blue-600/30 transition-colors"
           >
              Add Unique Element (PFADD)
           </button>
       </div>
   );
}

export function HLLLesson() {
  const code = `// Simulate the core idea of HyperLogLog
#include <iostream>
#include <vector>
#include <cmath>

int countLeadingZeros(uint32_t x) {
    if (x == 0) return 32;
    int n = 0;
    while ((x & 0x80000000) == 0) {
        n++;
        x <<= 1;
    }
    return n;
}

int main() {
    uint32_t hash1 = 0b00010110000000000000000000000000;
    uint32_t hash2 = 0b01010110000000000000000000000000;
    
    std::cout << "Max zeros hash1: " << countLeadingZeros(hash1) << std::endl;
    std::cout << "Max zeros hash2: " << countLeadingZeros(hash2) << std::endl;
    // 2^3 = ~8 estimated cardinality if max leading zeros is 3
    
    return 0;
}`;

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module II • Lesson 2</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">HyperLogLog</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  How does Redis count 1 billion unique YouTube video views using only 12 Kilobytes of memory?
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Coin Flip Analogy</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      If you flip a coin and get "Heads" 10 times in a row, you can guess that you have been flipping that coin for a very long time (at least 2^10 flips).
                  </p>
                  <p>
                      HyperLogLog hashes every element. It records the maximum number of consecutive leading zeros it has ever seen in any hash. If the maximum leading zeros seen is <strong>k</strong>, the estimated total number of unique elements is roughly <strong>2^k</strong>.
                  </p>
                  <p>
                      To reduce variance, it divides the hashes into thousands of "registers" and averages them using the Harmonic Mean. Redis uses 16,384 registers to achieve a standard error of strictly 0.81%.
                  </p>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">Interactive Simulation</h2>
              <HLLVisualizer />
          </section>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl p-6">
         <div className="h-full flex flex-col pt-4">
             <div className="flex items-center gap-2 mb-4">
                 <Target size={16} className="text-red-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Exercise: Count Leading Zeros</h3>
             </div>
             <p className="text-zinc-400 text-sm mb-6 max-w-xl">
                 The core algorithm just counts leading zeros of incoming hashed data.
             </p>
             <div className="flex-1 min-h-0">
                 <InteractiveEditor 
                    initialCode={code} 
                    expectedOutput={"Max zeros hash1: 3\\nMax zeros hash2: 1"}
                 />
             </div>
         </div>
      </div>
    </div>
  );
}
