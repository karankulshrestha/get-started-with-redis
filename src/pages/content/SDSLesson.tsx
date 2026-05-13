import { CodeBlock } from "../../components/ui/CodeBlock";
import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { SDSVisualizer } from "../../components/visualizations/SDSVisualizer";
import { ArrowLeft, ArrowRight, Lightbulb, BrainCircuit } from "lucide-react";

export function SDSLesson() {
  const cStringCode = `
// The problem with standard C strings
#include <string.h>
#include <stdio.h>

int main() {
    char* myString = "Redis";
    
    // O(N) complexity - must traverse until '\\0' is found
    size_t length = strlen(myString); 
    
    // Binary Unsafety - Cannot contain '\\0' inside the payload
    char binaryData[] = {'R', 'e', '\\0', 'd', 'i', 's'};
    printf("%zu\\n", strlen(binaryData)); // Will incorrectly print 2!
    
    return 0;
}
  `.trim();

  const sdsStructCode = `
// Simplified Redis SDS Header (from sds.h)
typedef char *sds;

/* Note: sdshdr5 is never used, we only access flags.
 * The 8/16/32/64 bit variants specify the max string length. */
struct __attribute__ ((__packed__)) sdshdr8 {
    uint8_t len;     /* Used: number of bytes used by the string */
    uint8_t alloc;   /* Excludes the header and null terminator */
    unsigned char flags; /* 3 lsb of type, 5 msb of unused bits */
    char buf[];      /* Actual string payload */
};
  `.trim();

  return (
    <div className="flex h-full">
      {/* Scrollable Content Pane */}
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module I • Lesson 2</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">Simple Dynamic Strings (SDS)</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  Redis is written in C, but it entirely avoids C-style strings. Why? Because strings in standard C are fundamentally broken for high-performance databases.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Problem with <code>char*</code></h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      In standard C, a string is merely a pointer to an array of characters in memory. The end of the string is signified by a special null terminator byte (<code>\0</code>).
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-4">
                      <li><strong className="text-zinc-200">O(N) Length Calculation:</strong> To find the length of a C string, the CPU must scan every single byte until it hits <code>\0</code>. In a high-throughput database, calling <code>strlen()</code> on massive payloads is performance suicide.</li>
                      <li><strong className="text-zinc-200">Binary Un-safe:</strong> Because <code>\0</code> signifies the end, you cannot store a raw `\0` byte inside your string. This prevents storing serialized binaries, compressed data, or images.</li>
                      <li><strong className="text-zinc-200">Buffer Overflows:</strong> Appending to a C string requires tedious manual memory reallocation calculations to avoid overwriting adjacent memory.</li>
                  </ul>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Redis Solution: SDS</h2>
              <p className="text-zinc-400 leading-relaxed">
                  Redis solves this by inventing its own string type: <strong>Simple Dynamic Strings</strong>. SDS works by placing a small metadata header immediately <i>before</i> the character array in memory.
              </p>
              
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex gap-4">
                 <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                    <BrainCircuit className="text-red-400 shadow-sm" size={20} />
                 </div>
                 <div>
                    <h4 className="text-zinc-200 font-semibold mb-2">Systems Engineering Takeaway</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                        Data structures are fundamentally about spatial locality. By packing the length (<code>len</code>) and capacity (<code>alloc</code>) right next to the string memory, Redis guarantees that fetching the string length requires exactly <strong>zero loops</strong>—it's an O(1) operation. The CPU cache also loves this locality.
                    </p>
                 </div>
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <button className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Previous: Intro
              </button>
              <button className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
                  Next: Hash Tables <ArrowRight size={16} />
              </button>
          </div>
        </div>
      </div>

      {/* Code & Interactive Pane */}
      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl">
         
         {/* Interactive Visualizer */}
         <div className="flex-1 p-6 border-b border-zinc-800 overflow-y-auto">
             <div className="flex items-center gap-2 mb-4">
                 <Lightbulb size={16} className="text-amber-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Memory Inspector Workspace</h3>
             </div>
             
             <SDSVisualizer />

             <div className="mt-8 flex flex-col gap-6">
                <CodeBlock 
                    code={sdsStructCode} 
                    title="src/sds.h" 
                    language="C" 
                    className="border-red-900/30"
                />
                <div className="flex-1 min-h-[400px]">
                    <InteractiveEditor 
                       initialCode={`#include <iostream>\n#include <string.h>\n#include <stdint.h>\n\n// Simplified SDS struct\nstruct __attribute__ ((__packed__)) sdshdr8 {\n    uint8_t len;\n    uint8_t alloc;\n    unsigned char flags;\n    char buf[];\n};\n\n// TODO: Implement an O(1) function to get the length of an SDS string\nsize_t sdslen(const char *s) {\n    // Hint: We passed you the raw character array (buf). \n    // You need to subtract from the pointer to find the header.\n    return 0;\n}\n\nint main() {\n    // Simulation setup...\n    // Expected output should match SDS len\n    return 0;\n}`}
                       solution={`// Correct Implementation\nsize_t sdslen(const char *s) {\n    struct sdshdr8 *sh = (struct sdshdr8 *)(s - sizeof(struct sdshdr8));\n    return sh->len;\n}`}
                       expectedOutput={`5`}
                       hints={["Use pointer arithmetic. Cast the char pointer backward by sizeof(struct sdshdr8)."]}
                    />
                </div>
             </div>
         </div>
      </div>
    </div>
  );
}
