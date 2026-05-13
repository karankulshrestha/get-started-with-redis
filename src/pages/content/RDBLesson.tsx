import { CodeBlock } from "../../components/ui/CodeBlock";
import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { RDBVisualizer } from "../../components/visualizations/RDBVisualizer";
import { ArrowLeft, ArrowRight, Lightbulb, Activity, Save } from "lucide-react";
import { Link } from "react-router-dom";

export function RDBLesson() {
  const forkCode = `
// Simplified Redis BGSAVE (from rdb.c)
int rdbSaveBackground(char *filename, rdbSaveInfo *rsi) {
    pid_t childpid;
    
    if (server.rdb_child_pid != -1) return C_ERR; // Already saving
    
    if ((childpid = redisFork(CHILD_TYPE_RDB)) == 0) {
        /* Child */
        redisSetProcTitle("redis-rdb-bgsave");
        int retval = rdbSave(filename,rsi);
        if (retval == C_OK) {
            exitFromChild(0);
        } else {
            exitFromChild(1);
        }
    } else {
        /* Parent */
        if (childpid == -1) {
            serverLog(LL_WARNING,"Can't save in background: fork: %s",
                strerror(errno));
            return C_ERR;
        }
        server.rdb_child_pid = childpid;
        server.rdb_save_time_start = time(NULL);
        return C_OK;
    }
    return C_OK; /* unreached */
}
  `.trim();

  return (
    <div className="flex h-full">
      {/* Scrollable Content Pane */}
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module III • Lesson 1</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">RDB Snapshots & Copy-on-Write</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  How does a single-threaded in-memory database save gigabytes of data to disk without blocking operations? It uses a brilliant OS-level trick: <strong>Copy-on-Write (CoW)</strong>.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Problem with Saving Data</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      Redis is fundamentally an in-memory database. If the server crashes or loses power, everything is gone. To solve this, Redis needs to periodically snapshot its memory to a file (the RDB file).
                  </p>
                  <p>
                      However, Redis is generally single-threaded for command execution. If it pauses to write 10GB of memory to a slow hard drive, the database will be unresponsive to clients for seconds, or even minutes!
                  </p>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The <code>fork()</code> Solution</h2>
              <p className="text-zinc-400 leading-relaxed">
                  When you run a <code>BGSAVE</code>, Redis calls the glibc <code>fork()</code> function. This tells the operating system (like Linux) to create an exact clone of the current process. 
                  The child process takes all the time it needs to iterate over the dictionary and save the data to disk, while the parent process continues serving clients immediately.
              </p>
              
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex gap-4 mt-6">
                 <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                    <Save className="text-red-400 shadow-sm" size={20} />
                 </div>
                 <div>
                    <h4 className="text-zinc-200 font-semibold mb-2">Wait, doesn't that double memory usage?</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                        No! Because of <strong>Copy-on-Write (CoW)</strong>. When <code>fork()</code> is called, the OS doesn't actually copy the RAM. It points both processes to the exact same memory pages and marks them as "Read-Only". 
                        <br/><br/>
                        If the parent process attempts to write/modify a page, an OS exception is thrown, the OS intercepts it, copies <i>just that specific 4KB page</i>, and then allows the write to proceed.
                    </p>
                 </div>
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/lesson/sds" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Previous: SDS
              </Link>
              <Link to="/lesson/aof" className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
                  Next: AOF <ArrowRight size={16} />
              </Link>
          </div>
        </div>
      </div>

      {/* Code & Interactive Pane */}
      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl">
         
         {/* Interactive Visualizer */}
         <div className="flex-1 p-6 border-b border-zinc-800 overflow-y-auto">
             <div className="flex items-center gap-2 mb-4">
                 <Activity size={16} className="text-emerald-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">OS Process Inspector</h3>
             </div>
             
             <RDBVisualizer />

             <div className="mt-8 flex flex-col gap-6">
                <CodeBlock 
                    code={forkCode} 
                    title="src/rdb.c" 
                    language="C" 
                />
                
                <div className="flex-1 min-h-[400px]">
                    <InteractiveEditor 
                       initialCode={`#include <iostream>\n\n// OS simulation\nint fork_sim() {\n    // return 0 for child, >0 for parent\n    return 0;\n}\n\nvoid saveToDisk() { std::cout << "Saving memory to disk\\n"; }\nvoid continueServing() { std::cout << "Handling new client requests\\n"; }\n\nint main() {\n    std::cout << "BGSAVE requested.\\n";\n    \n    // TODO: implement the fork pattern for background saving\n    \n    return 0;\n}`}
                       solution={`int main() {\n    std::cout << "BGSAVE requested.\\n";\n    int pid = fork_sim();\n    if (pid == 0) {\n        saveToDisk();\n    } else {\n        continueServing();\n    }\n    return 0;\n}`}
                       expectedOutput={`BGSAVE requested.\nSaving memory to disk`}
                       hints={["Call fork_sim(). If it returns 0, you are the child, so saveToDisk(). Else, you are parent, so continueServing()."]}
                    />
                </div>
             </div>
         </div>
      </div>
    </div>
  );
}
