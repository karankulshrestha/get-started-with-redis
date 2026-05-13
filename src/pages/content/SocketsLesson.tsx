import { CodeBlock } from "../../components/ui/CodeBlock";
import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { SocketsVisualizer } from "../../components/visualizations/SocketsVisualizer";
import { ArrowLeft, ArrowRight, Network, Server } from "lucide-react";
import { Link } from "react-router-dom";

export function SocketsLesson() {
  const socketCode = `
// Basic TCP Server in C
#include <sys/socket.h>
#include <netinet/in.h>

int main() {
    // 1. Create a socket (returns a file descriptor)
    int server_fd = socket(AF_INET, SOCK_STREAM, 0);

    struct sockaddr_in address;
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = INADDR_ANY;
    address.sin_port = htons(6379);

    // 2. Bind the socket to port 6379
    bind(server_fd, (struct sockaddr *)&address, sizeof(address));

    // 3. Listen for incoming connections
    listen(server_fd, 511); // Redis uses 511 backlog

    // 4. Accept a connection (BLOCKING by default!)
    int client_fd = accept(server_fd, NULL, NULL);

    // 5. Read/Write data
    char buffer[1024];
    read(client_fd, buffer, 1024);
    
    return 0;
}
  `.trim();

  return (
    <div className="flex h-full">
      {/* Scrollable Content Pane */}
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module II • Lesson 1</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">Socket Programming</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  Before we can build an event loop, we need to understand how Linux networks. Everything in Linux is a file, including network connections.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Socket API</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      To accept TCP connections, Redis acts as a server. The POSIX socket API provides a standard sequence of system calls to achieve this:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-4">
                      <li><code>socket()</code>: Asks the OS to create a new communication endpoint and returns an integer ID called a <strong>File Descriptor (FD)</strong>.</li>
                      <li><code>bind()</code>: Associates the socket FD with a specific IP address and Port (like 6379).</li>
                      <li><code>listen()</code>: Tells the OS "I am a server, I am ready to accept incoming connections."</li>
                      <li><code>accept()</code>: Takes the first connected client off the OS's backlog queue. <strong>Crucially, it returns a brand new File Descriptor for that specific client.</strong></li>
                  </ul>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">The Blocking Problem</h2>
              <p className="text-zinc-400 leading-relaxed">
                  By default, sockets are <strong>blocking</strong>. If Redis calls <code>accept()</code> and no clients are trying to connect, the entire thread goes to sleep while waiting.
                  If Redis calls <code>read()</code> on a client socket, and the client hasn't sent data yet, the thread sleeps.
              </p>
              
              <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl flex gap-4 mt-6">
                 <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                    <Server className="text-red-400 shadow-sm" size={20} />
                 </div>
                 <div>
                    <h4 className="text-zinc-200 font-semibold mb-2">Why is blocking bad?</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                        If Redis is a single-threaded architecture, and it blocks while waiting for Client A to send data, it cannot serve Client B, C, or D. It would lock up entirely! 
                        <br/><br/>
                        In the next lesson, we will make sockets <strong>non-blocking</strong> and introduce an Event Loop to handle thousands of connections concurrently on a single thread.
                    </p>
                 </div>
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/lesson/skiplist" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Previous: Skip Lists
              </Link>
              <Link to="/lesson/reactor" className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
                  Next: Reactor Pattern <ArrowRight size={16} />
              </Link>
          </div>
        </div>
      </div>

      {/* Code & Interactive Pane */}
      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl">
         
         <div className="flex-1 p-6 border-b border-zinc-800 overflow-y-auto">
             <div className="flex items-center gap-2 mb-4">
                 <Network size={16} className="text-blue-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">TCP Socket Lifecycle</h3>
             </div>
             
             <SocketsVisualizer />

             <div className="mt-8 flex flex-col gap-6">
                <CodeBlock 
                    code={socketCode} 
                    title="server.c" 
                    language="C" 
                />
                <div className="flex-1 min-h-[400px]">
                    <InteractiveEditor 
                       initialCode={`#include <iostream>\n#include <vector>\n\n// A simulation of socket API\nint socket_sim() { return 3; }\nvoid bind_sim(int fd) { std::cout << "Bound fd " << fd << "\\n"; }\nvoid listen_sim(int fd) { std::cout << "Listening on fd " << fd << "\\n"; }\nint accept_sim(int fd) { \n    std::cout << "Accepted connection on fd " << fd << "\\n"; \n    return 4; \n}\n\nint main() {\n    // TODO: Write a server setup sequence using the sim functions above\n    return 0;\n}`}
                       solution={`int main() {\n    int server_fd = socket_sim();\n    bind_sim(server_fd);\n    listen_sim(server_fd);\n    int client_fd = accept_sim(server_fd);\n    return 0;\n}`}
                       expectedOutput={`Bound fd 3\nListening on fd 3\nAccepted connection on fd 3`}
                       hints={["Call socket_sim, then bind, then listen, then accept using the returned fd."]}
                    />
                </div>
             </div>
         </div>
      </div>
    </div>
  );
}
