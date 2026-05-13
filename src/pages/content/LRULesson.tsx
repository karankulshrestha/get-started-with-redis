import { CodeBlock } from "../../components/ui/CodeBlock";
import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, ArrowRight, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useState } from "react";

function LRUVisualizer() {
  const [cache, setCache] = useState<number[]>([1, 2, 3]);
  const [access, setAccess] = useState<number | null>(null);

  const handleAccess = (item: number) => {
    setAccess(item);
    setTimeout(() => {
        setCache(prev => {
            const next = prev.filter(x => x !== item);
            next.push(item);
            if (next.length > 3) next.shift(); // Evict LRU
            return next;
        });
        setAccess(null);
    }, 600);
  };

  return (
     <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col items-center">
         <div className="flex gap-2 mb-8">
            {[1,2,3,4,5].map(n => (
                <button
                   key={n}
                   onClick={() => handleAccess(n)}
                   className="w-10 h-10 rounded bg-zinc-800 border border-zinc-700 text-zinc-300 font-mono text-sm hover:border-blue-500 hover:text-blue-400 transition-colors"
                >
                    {n}
                </button>
            ))}
         </div>
         <div className="flex gap-4 items-center relative">
             <div className="text-[10px] text-zinc-500 font-bold uppercase rotate-180" style={{ writingMode: 'vertical-rl' }}>Least Recent</div>
             {cache.map((item, idx) => (
                 <motion.div
                    key={`${item}-${idx}`}
                    layout
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ 
                       scale: access === item ? 1.1 : 1, 
                       opacity: 1,
                       borderColor: access === item ? "#3b82f6" : "#3f3f46"
                    }}
                    className="w-16 h-16 rounded-lg border-2 flex items-center justify-center font-mono text-lg text-zinc-100 bg-zinc-800"
                 >
                    {item}
                 </motion.div>
             ))}
             <div className="text-[10px] text-emerald-500 font-bold uppercase rotate-180" style={{ writingMode: 'vertical-rl' }}>Most Recent</div>
         </div>
         <p className="text-zinc-500 text-xs mt-6">Capacity: 3. Access items to move them to MRU. Evicts from LRU.</p>
     </div>
  );
}

export function LRULesson() {
  const initialCode = `#include <iostream>
#include <unordered_map>
#include <list>

class LRUCache {
private:
    int capacity;
    // TODO: Define your data structures
    // Hint: std::list for usage tracking, std::unordered_map for O(1) access

public:
    LRUCache(int capacity) {
        this->capacity = capacity;
    }
    
    int get(int key) {
        // TODO: Implement get
        return -1;
    }
    
    void put(int key, int value) {
        // TODO: Implement put
    }
};

int main() {
    LRUCache cache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    std::cout << cache.get(1) << std::endl; // returns 1
    cache.put(3, 3); // evicts key 2
    std::cout << cache.get(2) << std::endl; // returns -1 (not found)
    return 0;
}`;

  const solution = `#include <iostream>
#include <unordered_map>
#include <list>

class LRUCache {
private:
    int capacity;
    std::list<int> lruList; 
    std::unordered_map<int, std::pair<int, std::list<int>::iterator>> cacheMap;

public:
    LRUCache(int cap) : capacity(cap) {}
    
    int get(int key) {
        if (cacheMap.find(key) == cacheMap.end()) return -1;
        // Move to front (Most Recently Used)
        lruList.splice(lruList.begin(), lruList, cacheMap[key].second);
        return cacheMap[key].first;
    }
    
    void put(int key, int value) {
        if (cacheMap.find(key) != cacheMap.end()) {
            lruList.splice(lruList.begin(), lruList, cacheMap[key].second);
            cacheMap[key].first = value;
            return;
        }
        if (lruList.size() == capacity) {
            int lruKey = lruList.back();
            lruList.pop_back();
            cacheMap.erase(lruKey);
        }
        lruList.push_front(key);
        cacheMap[key] = {value, lruList.begin()};
    }
}`;

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module II • Lesson 1</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">LRU & LFU Eviction</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  When Redis runs out of memory, it must decide which keys to delete. The Least Recently Used (LRU) algorithm is one of the most critical components of Redis as a Cache.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The LRU Architecture</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      A strict LRU cache requires O(1) performance for both <code>get</code> and <code>put</code>. To achieve this, we combine two data structures:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-4 text-zinc-400">
                      <li><strong>Hash Map:</strong> Provides O(1) lookups by key.</li>
                      <li><strong>Doubly-Linked List:</strong> Tracks the usage order. The front is the MRU (Most Recently Used), and the back is the LRU.</li>
                  </ul>
                  <p className="mt-4">
                      When a key is accessed, we move its node to the front of the list. When capacity is reached, we pop the back of the list and remove it from the map.
                  </p>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">Interactive Eviction</h2>
              <LRUVisualizer />
          </section>

          <section className="space-y-6 bg-red-950/20 border border-red-500/20 p-6 rounded-xl">
              <h2 className="text-xl font-bold text-red-400">Redis Approximated LRU</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-300">
                  <p>
                      <strong>Fun Fact:</strong> Redis <i>doesn't</i> use a strict LRU with a doubly-linked list! Maintaining pointers for millions of keys consumes too much memory (16 bytes per key).
                  </p>
                  <p>
                      Instead, Redis uses an <strong>Approximated LRU</strong>. It samples a few random keys (usually 5) and evicts the one with the oldest access time recorded in its 24-bit LRU clock field.
                  </p>
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Back
              </Link>
          </div>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl p-6">
         <div className="h-full flex flex-col pt-4">
             <div className="flex items-center gap-2 mb-4">
                 <Activity size={16} className="text-emerald-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Exercise: Build an O(1) LRU Cache</h3>
             </div>
             <p className="text-zinc-400 text-sm mb-6 max-w-xl">
                 Implement an LRU cache in C++ using a combination of <code>std::unordered_map</code> and <code>std::list</code>. Ensure both <code>get</code> and <code>put</code> operate in O(1) time.
             </p>
             <div className="flex-1 min-h-0">
                 <InteractiveEditor 
                    initialCode={initialCode} 
                    solution={solution}
                    expectedOutput={"1\n-1"}
                    hints={["Use std::list to manage the history. Store iterators in the map to achieve O(1) splice operations."]}
                 />
             </div>
         </div>
      </div>
    </div>
  );
}
