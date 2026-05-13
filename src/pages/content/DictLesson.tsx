import { CodeBlock } from "../../components/ui/CodeBlock";
import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, ArrowRight, Hash } from "lucide-react";
import { Link } from "react-router-dom";

export function DictLesson() {
  const code = `
/* Hash Tables in Redis (from dict.h) */
typedef struct dictEntry {
    void *key;
    union {
        void *val;
        uint64_t u64;
        int64_t s64;
        double d;
    } v;
    struct dictEntry *next; // Resolves collisions via chaining
} dictEntry;

/* A dictionary holds two Hash Tables for incremental rehashing */
typedef struct dict {
    dictType *type;
    void *privdata;
    dictht ht[2]; // Two hash tables!
    long rehashidx; /* rehashing not in progress if rehashidx == -1 */
    unsigned long iterators;
} dict;
  `.trim();

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module I • Lesson 3</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">Hash Tables & Dictionaries</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  Redis is fundamentally a giant Key-Value store. The entire database is backed by a massively scalable, non-blocking Hash Table implementation.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Rehashing Problem</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      In standard hash tables, when the table gets too full (high load factor), you must "rehash". You allocate a new, larger array, and move every single key from the old array to the new one.
                  </p>
                  <p>
                      If a Redis database has 100 million keys, rehashing them all at once would freeze the server for seconds. Redis cannot afford to block operations!
                  </p>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">Incremental Rehashing</h2>
              <p className="text-zinc-400 leading-relaxed">
                  Redis solves this using <strong>Incremental Rehashing</strong>. A Redis <code>dict</code> actually holds <i>two</i> hash tables (<code>ht[0]</code> and <code>ht[1]</code>).
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-zinc-400">
                  <li>When it's time to resize, Redis creates a larger table in <code>ht[1]</code>.</li>
                  <li>Instead of moving everything at once, Redis moves a few keys over every time a client performs an operation (GET, SET, etc) on the dictionary.</li>
                  <li>Once all keys are moved, <code>ht[1]</code> becomes <code>ht[0]</code>, and the old memory is freed. The database never freezes!</li>
              </ul>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/lesson/sds" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Previous: SDS
              </Link>
              <Link to="/lesson/skiplist" className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
                  Next: Skip Lists <ArrowRight size={16} />
              </Link>
          </div>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl">
         <div className="flex-1 p-6 border-b border-zinc-800 overflow-y-auto">
             <div className="flex items-center gap-2 mb-4">
                 <Hash size={16} className="text-emerald-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Redis dict Structure</h3>
             </div>
             
             <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 flex items-center justify-center min-h-[300px]">
                 <div className="flex gap-12">
                     <div className="flex flex-col items-center gap-2">
                         <span className="text-xs font-mono text-zinc-500 uppercase">ht[0] (Old)</span>
                         <div className="w-24 h-48 border-2 border-zinc-700 bg-zinc-800/50 rounded flex flex-col justify-around px-2 opacity-50 relative">
                             <div className="w-full h-8 bg-zinc-700 flex items-center justify-center text-[10px] text-zinc-400 font-mono">idx: 0</div>
                             <div className="w-full h-8 bg-zinc-700 flex items-center justify-center text-[10px] text-zinc-400 font-mono">idx: 1</div>
                             <div className="w-full h-8 bg-zinc-700 flex items-center justify-center text-[10px] text-zinc-400 font-mono">idx: 2</div>
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-zinc-400 font-bold rotate-90 tracking-widest text-xs">MIGRATING</div>
                         </div>
                     </div>
                     
                     <div className="flex flex-col items-center gap-2">
                         <span className="text-xs font-mono text-emerald-500 uppercase">ht[1] (New)</span>
                         <div className="w-32 h-64 border-2 border-emerald-500/50 bg-emerald-950/20 rounded flex flex-col justify-around px-2 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                             <div className="w-full h-8 bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 font-mono">idx: 0</div>
                             <div className="w-full h-8 bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 font-mono">idx: 1</div>
                             <div className="w-full h-8 bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 font-mono">idx: 2</div>
                             <div className="w-full h-8 bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 font-mono">idx: 3</div>
                             <div className="w-full h-8 bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center text-[10px] text-emerald-400 font-mono">idx: 4</div>
                         </div>
                     </div>
                 </div>
             </div>

             <div className="mt-8 flex flex-col gap-6">
                <CodeBlock 
                    code={code} 
                    title="src/dict.h" 
                    language="C" 
                />
                <div className="flex-1 min-h-[400px]">
                    <InteractiveEditor 
                       initialCode={`#include <iostream>\n#include <vector>\n\nclass Dict {\n    std::vector<int> ht[2];\n    int rehashidx;\npublic:\n    Dict() {\n        ht[0].resize(4, -1);\n        rehashidx = -1;\n    }\n    \n    void startRehash() {\n        ht[1].resize(8, -1);\n        rehashidx = 0;\n    }\n    \n    // TODO: Implement a function to move 1 bucket from ht[0] to ht[1]\n    void rehashStep() {\n        if (rehashidx == -1) return;\n        // your logic to move element at rehashidx and increment it\n    }\n};`}
                       solution={`void rehashStep() {\n    if (rehashidx == -1) return;\n    if (ht[0][rehashidx] != -1) {\n        // Rehash to new table (simplified)\n        ht[1][rehashidx] = ht[0][rehashidx];\n        ht[0][rehashidx] = -1;\n    }\n    rehashidx++;\n    if (rehashidx >= ht[0].size()) {\n        ht[0] = ht[1];\n        ht[1].clear();\n        rehashidx = -1;\n    }\n}`}
                       expectedOutput={`Rehashed next bucket`}
                       hints={["Check if rehashidx is valid, copy the element to ht[1], clear it from ht[0], and increment rehashidx. Close rehash if done."]}
                    />
                </div>
             </div>
         </div>
      </div>
    </div>
  );
}
