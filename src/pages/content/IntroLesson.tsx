import { CodeBlock } from "../../components/ui/CodeBlock";
import { ArrowLeft, ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export function IntroLesson() {
  return (
    <div className="flex h-full">
      {/* Scrollable Content Pane */}
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module I • Lesson 1</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">Why Rebuild Redis?</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  Redis is arguably one of the most beautiful codebases in infrastructure software. Rebuilding it from scratch is the ultimate masterclass in Systems Engineering.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Power of C & C++</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      Modern application developers are shielded from memory layouts, CPU caches, and OS-level system calls by garbage-collected languages (Java, Python, JS). 
                  </p>
                  <p>
                      To achieve microsecond latencies and process millions of operations per second, Redis speaks directly to the OS kernel. By rebuilding Redis in modern C++, you will learn:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-4 text-zinc-300">
                      <li><strong>Memory Management:</strong> How cache locality and fragmentation impact performance.</li>
                      <li><strong>Event Loops:</strong> How to handle 10,000+ concurrent connections on a single thread.</li>
                      <li><strong>Custom Data Structures:</strong> Why standard library data structures are often not good enough.</li>
                      <li><strong>Distributed Consensus:</strong> How multiple servers agree on truth during a network partition.</li>
                  </ul>
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Back to Dashboard
              </Link>
              <Link to="/lesson/sds" className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
                  Next: Simple Dynamic Strings <ArrowRight size={16} />
              </Link>
          </div>
        </div>
      </div>

      {/* Code & Interactive Pane */}
      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl items-center justify-center p-8">
         <div className="max-w-md w-full space-y-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                   <Zap className="text-red-500" size={32} />
                </div>
                <h3 className="text-xl font-bold text-zinc-100">The Redis Philosophy</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                    "Redis is not a generic database. It is a data structure server. You don't ask it to do complex queries, you ask it to store your data in a way that is incredibly fast to retrieve."
                </p>
            </div>
            
            <CodeBlock 
                code={
`int main(int argc, char **argv) {
    initServer();
    aeMain(server.el);
    aeDeleteEventLoop(server.el);
    return 0;
}`
                } 
                title="src/server.c (The core of Redis)"
                language="C"
            />
         </div>
      </div>
    </div>
  );
}
