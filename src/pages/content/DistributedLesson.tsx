import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, Zap } from "lucide-react";
import { Link } from "react-router-dom";

export function DistributedLesson({ title, id }: { title: string; id: string }) {

  const replCode = `#include <iostream>

class Replica {
    int offset;
public:
    Replica() : offset(0) {}
    void updateOffset(int received) {
        offset += received;
    }
    int getOffset() const { return offset; }
};

int main() {
    Replica r;
    r.updateOffset(10);
    std::cout << "Offset: " << r.getOffset() << "\\n";
    return 0;
}`;

  const sentinelCode = `#include <iostream>

int main() {
    std::cout << "Sentinel monitoring primary.\\n";
    std::cout << "Primary failed. Promoting replica to primary.\\n";
    return 0;
}`;

  const clusterCode = `#include <iostream>

int hashSlot(const std::string& key) {
    return key.length() % 16384; 
}

int main() {
    std::cout << "Slot assigned: " << hashSlot("user:123") << "\\n";
    return 0;
}`;

  const gossipCode = `#include <iostream>

int main() {
    std::cout << "Node A pinged Node B with its state.\\n";
    std::cout << "Node B merged state and responded with Pong.\\n";
    return 0;
}`;

  let code = replCode;
  let expected = "Offset: 10";
  if (id === "sentinel") {
    code = sentinelCode;
    expected = "Sentinel monitoring primary.\nPrimary failed. Promoting replica to primary.";
  } else if (id === "cluster") {
    code = clusterCode;
    expected = "Slot assigned: 8";
  } else if (id === "gossip") {
    code = gossipCode;
    expected = "Node A pinged Node B with its state.\nNode B merged state and responded with Pong.";
  }

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module V</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">{title}</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  {id === "repl" && "Learn how primary nodes asynchronously replicate data to replicas."}
                  {id === "sentinel" && "Understand how Sentinel provides high availability and automatic failovers."}
                  {id === "cluster" && "Shard your data across multiple nodes with 16384 hash slots."}
                  {id === "gossip" && "Discover how Redis Cluster nodes share state without a centralized registry."}
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">
                  {id === "repl" ? "Master-Replica Sync" : id === "sentinel" ? "Failover Management" : id === "cluster" ? "Hash Slots" : "Gossip Protocol"}
              </h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  {id === "repl" && <p>Replication is fundamentally asynchronous. Replicas acknowledge the replication stream offset they have processed.</p>}
                  {id === "sentinel" && <p>A cluster of monitor processes observe the primary. If majority quorum agrees the primary is down, they elect a replica to take its place.</p>}
                  {id === "cluster" && <p>All keys are hashed using CRC16. The result modulo 16384 dictates which node owns the key.</p>}
                  {id === "gossip" && <p>Nodes periodically randomly select other nodes to ping. Over time, all nodes eventually learn the consistent state of the cluster.</p>}
              </div>
          </section>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl items-center justify-center p-8">
         <div className="w-full h-full flex flex-col space-y-8">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center space-y-4">
                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                   <Zap className="text-blue-500" size={32} />
                </div>
                <h3 className="text-xl font-bold text-zinc-100">Scaling Up</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                    Interactive visualizations for network partitions and replica sync...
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
