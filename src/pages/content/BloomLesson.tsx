import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, ArrowRight, Zap, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useState } from "react";

function BloomVisualizer() {
   const [elements, setElements] = useState<string[]>([]);
   const [checkItem, setCheckItem] = useState("apple");
   const [checkResult, setCheckResult] = useState<boolean | null>(null);
   const [bitset, setBitset] = useState(new Array(16).fill(0));

   const hash1 = (s: string) => (s.charCodeAt(0) * 3) % 16;
   const hash2 = (s: string) => (s.length * 7) % 16;

   const addElement = (item: string) => {
       if(!item) return;
       const bit1 = hash1(item);
       const bit2 = hash2(item);
       setBitset(prev => {
           const next = [...prev];
           next[bit1] = 1;
           next[bit2] = 1;
           return next;
       });
       setElements([...elements, item]);
   };

   const checkElement = (item: string) => {
       if(!item) return;
       const bit1 = hash1(item);
       const bit2 = hash2(item);
       setCheckResult(bitset[bit1] === 1 && bitset[bit2] === 1);
       setTimeout(() => setCheckResult(null), 2000);
   };

   return (
       <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col">
           <div className="flex items-center gap-1 mb-8 overflow-x-auto p-2">
               {bitset.map((b, i) => (
                   <motion.div 
                      key={i}
                      animate={{ backgroundColor: b === 1 ? "#3b82f6" : "#27272a" }}
                      className="w-8 h-8 rounded shrink-0 flex items-center justify-center border border-zinc-700/50 text-xs text-zinc-300 font-mono"
                   >
                       {b}
                   </motion.div>
               ))}
           </div>
           
           <div className="flex justify-between gap-8 h-32">
               <div className="flex-1 border-r border-zinc-800 pr-4">
                   <h4 className="text-xs font-bold uppercase text-zinc-500 mb-2">Add to Set</h4>
                   <div className="flex gap-2">
                       {['cat', 'dog', 'tree'].map(w => (
                           <button 
                             key={w}
                             onClick={() => addElement(w)}
                             className="px-2 py-1 bg-zinc-800 rounded text-xs hover:bg-zinc-700"
                           >+{w}</button>
                       ))}
                   </div>
                   <div className="mt-4 text-xs text-zinc-500 font-mono">Set: [{elements.join(', ')}]</div>
               </div>
               <div className="flex-1 pl-4">
                   <h4 className="text-xs font-bold uppercase text-zinc-500 mb-2">Check Exists</h4>
                   <div className="flex gap-2 mb-2">
                      <input 
                         value={checkItem} 
                         onChange={(e) => setCheckItem(e.target.value)}
                         className="bg-zinc-800 rounded px-2 py-1 text-xs text-zinc-300 border border-zinc-700 w-20"
                      />
                      <button onClick={() => checkElement(checkItem)} className="px-2 py-1 bg-blue-600 rounded text-xs text-white">Check</button>
                   </div>
                   {checkResult !== null && (
                       <div className={`text-xs font-bold ${checkResult ? 'text-emerald-400' : 'text-red-400'}`}>
                           {checkResult ? "Probably in set" : "Definitely NOT in set"}
                       </div>
                   )}
               </div>
           </div>
       </div>
   );
}

export function BloomLesson() {
  const code = `#include <iostream>
#include <vector>
#include <string>

class BloomFilter {
private:
    std::vector<bool> bitset;
    
    // Hash function 1
    int hash1(const std::string& s) {
        int hash = 0;
        for (char c : s) hash = (hash * 31 + c) % bitset.size();
        return hash;
    }
    
    // Hash function 2
    int hash2(const std::string& s) {
        int hash = 0;
        for (char c : s) hash = (hash * 37 + c) % bitset.size();
        return hash;
    }

public:
    BloomFilter(int size) : bitset(size, false) {}
    
    void add(const std::string& key) {
        bitset[hash1(key)] = true;
        bitset[hash2(key)] = true;
    }
    
    bool mightContain(const std::string& key) {
        return bitset[hash1(key)] && bitset[hash2(key)];
    }
};

int main() {
    BloomFilter bf(100);
    bf.add("redis");
    std::cout << bf.mightContain("redis") << std::endl; // 1 (true)
    std::cout << bf.mightContain("mysql") << std::endl; // 0 (false)
    return 0;
}`;

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module II • Lesson 3</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">Bloom Filters</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  How do you know if a user ID has already been registered out of 1 billion users, using only 10MB of memory? You use a Bloom Filter.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">Probabilistic Magic</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      A Bloom filter is a space-efficient probabilistic data structure that is used to test whether an element is a member of a set.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-4 text-zinc-400">
                      <li>False positives are possible (it might say "yes" when the element isn't there).</li>
                      <li>False negatives are <strong>impossible</strong> (if it says "no", it is definitely not there).</li>
                  </ul>
                  <p className="mt-4">
                      Instead of storing the actual keys, it runs the key through multiple hash functions and flips bits in a large bit array. Redis provides Bloom Filters via the <code>RedisBloom</code> module.
                  </p>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">Interactive Simulation</h2>
              <BloomVisualizer />
          </section>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl p-6">
         <div className="h-full flex flex-col pt-4">
             <div className="flex items-center gap-2 mb-4">
                 <Target size={16} className="text-red-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Exercise: Build a Bloom Filter</h3>
             </div>
             <p className="text-zinc-400 text-sm mb-6 max-w-xl">
                 Implement the <code>add</code> and <code>mightContain</code> methods. Notice how multiple items might end up flipping the same bits, causing a collision (False Positive).
             </p>
             <div className="flex-1 min-h-0">
                 <InteractiveEditor 
                    initialCode={code} 
                    expectedOutput={"1\n0"}
                 />
             </div>
         </div>
      </div>
    </div>
  );
}
