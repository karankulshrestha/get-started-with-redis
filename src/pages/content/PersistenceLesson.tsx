import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export function PersistenceLesson({ title, id }: { title: string; id: string }) {

  const aofCode = `#include <iostream>
#include <string>
#include <vector>

class AOFLogger {
    std::vector<std::string> log;
public:
    void append(const std::string& cmd) {
        log.push_back(cmd);
    }
    void fsync() {
        std::cout << "Fsyncing " << log.size() << " commands to disk.\\n";
        log.clear();
    }
};

int main() {
    AOFLogger logger;
    logger.append("SET a 1");
    logger.fsync();
    return 0;
}`;

  const ioCode = `#include <iostream>

void writeToBuffer() {
    std::cout << "Data in OS page cache...\\n";
}

void forceSync() {
    std::cout << "fsync() called. Saved to physical disk.\\n";
}

int main() {
    writeToBuffer();
    forceSync();
    return 0;
}`;

  let code = aofCode;
  let expected = "Fsyncing 1 commands to disk.";
  if (id === "io") {
    code = ioCode;
    expected = "Data in OS page cache...\nfsync() called. Saved to physical disk.";
  }

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module IV</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">{title}</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  {id === "aof" && "Append Only Files record every write operation received by the server."}
                  {id === "io" && "Explore how OS page caches interact with fsync to balance speed and data safety."}
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">
                  {id === "aof" ? "AOF Persistence" : "Disk I/O"}
              </h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  {id === "aof" && (
                    <p>Instead of taking memory snapshots, AOF logs each executed command in a file. At restart, Redis re-plays all commands to reconstruct the dataset.</p>
                  )}
                  {id === "io" && (
                    <p>When you write to a file, the OS buffers it in memory. If power fails, data is lost unless you explicitly call <code>fsync()</code>, which forcefully flushes buffers to the storage device sector by sector.</p>
                  )}
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/lesson/rdb" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Previous Modules
              </Link>
          </div>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl items-center justify-center p-8">
         <div className="w-full h-full flex flex-col space-y-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                   <Zap className="text-blue-500" size={32} />
                </div>
                <h3 className="text-xl font-bold text-zinc-100">Disks and Memory</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                    Visualizing append-only files and fsync behaviors...
                </p>
            </div>
            
            <div className="flex-1 min-h-[400px] w-full">
                <InteractiveEditor 
                   initialCode={code}
                   expectedOutput={expected}
                />
            </div>
         </div>
      </div>
    </div>
  );
}
