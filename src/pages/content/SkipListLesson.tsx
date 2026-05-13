import { CodeBlock } from "../../components/ui/CodeBlock";
import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { SkipListVisualizer } from "../../components/visualizations/SkipListVisualizer";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";
import { Link } from "react-router-dom";

export function SkipListLesson() {
  const code = `
/* ZSETs in Redis are implemented as a Skip List */
typedef struct zskiplistNode {
    sds ele;
    double score;
    struct zskiplistNode *backward;
    struct zskiplistLevel {
        struct zskiplistNode *forward;
        unsigned long span;
    } level[];
} zskiplistNode;

typedef struct zskiplist {
    struct zskiplistNode *header, *tail;
    unsigned long length;
    int level;
} zskiplist;

// Finding an element takes O(log N) instead of O(N)
  `.trim();

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module I • Lesson 4</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">Skip Lists for ZSETS</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  How does Redis keep Sorted Sets (ZSETs) both sorted and blazingly fast for lookups? It uses a probabilistic data structure called a Skip List.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Sorted Set Problem</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      A ZSET in Redis requires elements to be ordered by a "score". If we used a standard linked list, inserting a new element or finding an element's rank would require scanning through the list one by one—an O(N) operation.
                  </p>
                  <p>
                      We could use a balanced binary search tree (like a Red-Black Tree), but they are extremely complex to implement, consume more memory due to tree pointers, and are difficult to update concurrently.
                  </p>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Skip List Innovation</h2>
              <p className="text-zinc-400 leading-relaxed">
                  A Skip List is just a layered linked list. Every node has a random probability (like flipping a coin) of being "promoted" to a higher level.
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-zinc-400">
                  <li><strong>Fast Lanes:</strong> Higher levels act as "express lanes" allowing the search algorithm to skip over large sections of the list.</li>
                  <li><strong>O(log N) Performance:</strong> By using these fast lanes, searching, inserting, and deleting all take logarithmic time.</li>
                  <li><strong>Simplicity:</strong> It is much simpler to implement in C than a balanced tree.</li>
              </ul>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/lesson/dict" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Previous: Hash Tables
              </Link>
              <Link to="/lesson/sockets" className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
                  Next: Socket Programming <ArrowRight size={16} />
              </Link>
          </div>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl">
         <div className="flex-1 p-6 border-b border-zinc-800 overflow-y-auto">
             <div className="flex items-center gap-2 mb-4">
                 <Layers size={16} className="text-blue-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Skip List Search Visualizer</h3>
             </div>
             
             <SkipListVisualizer />

             <div className="mt-8 flex flex-col gap-6">
                <CodeBlock 
                    code={code} 
                    title="src/server.h" 
                    language="C" 
                />
                <div className="flex-1 min-h-[400px]">
                    <InteractiveEditor 
                       initialCode={`#include <iostream>\n#include <vector>\n#include <cstdlib>\n\nstruct Node {\n    int val;\n    std::vector<Node*> forward;\n    Node(int val, int level) : val(val), forward(level, nullptr) {}\n};\n\nclass SkipList {\n    Node* head;\n    int maxLevel;\npublic:\n    SkipList() {\n        maxLevel = 4;\n        head = new Node(-1, maxLevel);\n    }\n    \n    int randomLevel() {\n        int lvl = 1;\n        while ((rand() & 1) && lvl < maxLevel) lvl++;\n        return lvl;\n    }\n    \n    // TODO: Implement insert\n    void insert(int num) {\n        // Hint: Maintain an update array to track nodes at each level that lead to insertion point\n        // Create new node with randomLevel()\n    }\n};`}
                       solution={`void insert(int val) {\n    std::vector<Node*> update(maxLevel, nullptr);\n    Node* curr = head;\n    for(int i = maxLevel - 1; i >= 0; i--) {\n        while(curr->forward[i] && curr->forward[i]->val < val) {\n            curr = curr->forward[i];\n        }\n        update[i] = curr;\n    }\n    int lvl = randomLevel();\n    Node* newNode = new Node(val, lvl);\n    for(int i = 0; i < lvl; i++) {\n        newNode->forward[i] = update[i]->forward[i];\n        update[i]->forward[i] = newNode;\n    }\n}`}
                       expectedOutput={`Inserted element successfully`}
                       hints={["To insert, you must search from top level down to bottom, keeping track of the 'update' node at each level where you drop down."]}
                    />
                </div>
             </div>
         </div>
      </div>
    </div>
  );
}
