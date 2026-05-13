import { CodeBlock } from "../../components/ui/CodeBlock";
import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, ArrowRight, Zap, Network } from "lucide-react";
import { Link } from "react-router-dom";

export function EventLoopLesson({ title, id }: { title: string; id: string }) {

  const reactorCode = `// Simple reactor pseudocode
#include <iostream>

int main() {
    std::cout << "Reactor started. Waiting for events..." << std::endl;
    // The Event Loop
    while (true) {
        // block until events are available
        // dispatch events to handlers
        break; // break for simulation
    }
    return 0;
}`;

  const epollCode = `// Simple epoll setup in C++
#include <sys/epoll.h>
#include <unistd.h>
#include <iostream>

#define MAX_EVENTS 10

int main() {
    int epoll_fd = epoll_create1(0);
    struct epoll_event ev, events[MAX_EVENTS];

    // Assuming server_fd is your listening socket
    int server_fd = 0; // standard input for simulation
    
    ev.events = EPOLLIN;
    ev.data.fd = server_fd;
    epoll_ctl(epoll_fd, EPOLL_CTL_ADD, server_fd, &ev);

    std::cout << "epoll configured. Waiting for I/O..." << std::endl;
    close(epoll_fd);
    return 0;
}`;

  const aeCode = `// Redis ae.c basic structure
#include <iostream>

// ae.c wraps select, epoll, kqueue
typedef void aeFileProc(int fd, void *clientData, int mask);

struct aeEventLoop {
    int maxfd;
    // state for epoll/kqueue
    void *apidata; 
};

int main() {
    std::cout << "Redis 'ae' Event Loop initialized." << std::endl;
    return 0;
}`;

  let code = reactorCode;
  let expected = "Reactor started. Waiting for events...";
  if (id === "epoll") {
    code = epollCode;
    expected = "epoll configured. Waiting for I/O...";
  } else if (id === "ae") {
    code = aeCode;
    expected = "Redis 'ae' Event Loop initialized.";
  }

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module III</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">{title}</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  {id === "reactor" && "Understand how Redis handles I/O multiplexing and the Reactor pattern to process concurrent events using a single thread."}
                  {id === "epoll" && "Learn how Linux's epoll and macOS's kqueue provide O(1) event notification for thousands of sockets."}
                  {id === "ae" && "Explore how Redis abstracts OS-specific multiplexing facilities into a single unified event loop library."}
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">
                  {id === "reactor" ? "The Reactor Pattern" : id === "epoll" ? "Kernel Multiplexing" : "The AE Library"}
              </h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  {id === "reactor" && (
                    <>
                        <p>Instead of creating a new OS thread per client (which scales poorly and crashes around 10k connections), an event loop uses non-blocking I/O.</p>
                        <ul className="list-disc pl-6 space-y-2 mt-4 text-zinc-300">
                            <li><strong>Synchronous Event Demultiplexer:</strong> Blocks until at least one event occurs.</li>
                            <li><strong>Dispatcher:</strong> Routes the event to the correct handler.</li>
                        </ul>
                    </>
                  )}
                  {id === "epoll" && (
                    <>
                        <p>The kernel monitors thousands of file descriptors. When a client sends data, the kernel wakes up the single Redis thread and hands it a list of sockets.</p>
                        <p>Unlike <code>select()</code>, which requires scanning all sockets, <code>epoll</code> returns exactly which sockets are ready.</p>
                    </>
                  )}
                  {id === "ae" && (
                    <>
                        <p>Redis implements its own simple Event-driven programming library (<code>ae</code>).</p>
                        <p>It acts as a thin wrapper and picks the best available polling mechanism at compile time (epoll on Linux, kqueue on macOS).</p>
                    </>
                  )}
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/lesson/sockets" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Previous Modules
              </Link>
          </div>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl p-6">
         <div className="h-full flex flex-col pt-4">
             <div className="flex items-center gap-2 mb-4">
                 <Network size={16} className="text-blue-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Exercise Exploration</h3>
             </div>
             <p className="text-zinc-400 text-sm mb-6 max-w-xl">
                 Run the code below to see the simulated initialization of the event loop.
             </p>
             <div className="flex-1 min-h-0">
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
