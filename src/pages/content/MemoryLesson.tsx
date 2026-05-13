import { CodeBlock } from "../../components/ui/CodeBlock";
import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import { Link } from "react-router-dom";

export function MemoryLesson() {
  const jemallocConfig = `/* Zmalloc abstraction layer in Redis */
#include <jemalloc/jemalloc.h>

void *zmalloc(size_t size) {
    void *ptr = malloc(size); // jemalloc intercepts this
    if (!ptr) zmalloc_oom_handler(size);
    update_zmalloc_stat_alloc(zmalloc_size(ptr));
    return ptr;
}`;

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module I • Lesson 5</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">Jemalloc & Memory Fragmentation</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  The standard C <code>malloc</code> leads to terrible memory fragmentation for millions of small allocations. Redis usually replaces it with jemalloc.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Problem with malloc</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      If you allocate 10 bytes and then 20 bytes, and free the 10 bytes, you have a 10-byte "hole" in your heap. If your next allocation is 15 bytes, it can't fit in the hole—it goes at the end. The memory becomes "fragmented."
                  </p>
                  <p>
                      Redis creates millions of small objects (like SDS strings for keys and values). If it used glibc's malloc, it might ask the OS for 20GB of RAM even if the data only requires 10GB.
                  </p>
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/lesson/skiplist" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Previous: Skip Lists
              </Link>
          </div>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl p-6">
         <div className="flex-1 overflow-y-auto pt-4">
             <div className="flex items-center gap-2 mb-4">
                 <Layers size={16} className="text-emerald-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Memory Visualizer</h3>
             </div>
             
             <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 mb-8 flex flex-col justify-center items-center h-[300px]">
                 <div className="w-full flex gap-1 bg-zinc-950 p-2 border border-zinc-800 rounded">
                     <div className="flex-1 h-12 bg-red-500/20 border border-red-500/50 flex items-center justify-center text-xs font-mono text-zinc-500">Free</div>
                     <div className="w-16 h-12 bg-zinc-700 flex items-center justify-center text-xs font-mono text-zinc-400">Used</div>
                     <div className="w-8 h-12 bg-red-500/20 border border-red-500/50 flex items-center justify-center text-[10px] font-mono text-zinc-500">Free</div>
                     <div className="flex-[2] h-12 bg-zinc-700 flex items-center justify-center text-xs font-mono text-zinc-400">Used</div>
                 </div>
                 <p className="mt-8 text-zinc-500 text-sm text-center max-w-sm">Jemalloc organizes memory into predictable chunks and arenas to minimize these scattered "holes" of free space.</p>
             </div>

             <div className="mt-8 flex flex-col gap-6">
                 <CodeBlock code={jemallocConfig} language="C" title="zmalloc.c" />
                 <div className="flex-1 min-h-[400px]">
                     <InteractiveEditor 
                        initialCode={`#include <iostream>\n#include <vector>\n\n// A highly simplified custom allocator simulation to prevent fragmentation\nclass SimpleArena {\n    std::vector<char> memory;\n    size_t offset;\npublic:\n    SimpleArena(size_t size) : memory(size), offset(0) {}\n    \n    // TODO: Implement an allocation method that just advances the offset\n    void* allocate(size_t bytes) {\n        // If out of memory, return nullptr\n        // Else assign current offset to a pointer, advance offset, and return pointer\n        return nullptr;\n    }\n};`}
                        solution={`void* allocate(size_t bytes) {\n    if (offset + bytes > memory.size()) return nullptr;\n    void* ptr = &memory[offset];\n    offset += bytes;\n    return ptr;\n}`}
                        expectedOutput={`Allocated successfully from Arena`}
                        hints={["Check if bytes + offset <= size. If so, return &memory[offset], then add bytes to offset."]}
                     />
                 </div>
             </div>
         </div>
      </div>
    </div>
  );
}
