import { Link } from "react-router-dom";
import { CURRICULUM } from "../data/curriculum";
import { ArrowRight, Terminal, Cpu, DatabaseZap, Network } from "lucide-react";

export function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 lg:py-20 flex flex-col gap-16">
      
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center max-w-3xl mx-auto gap-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-4">
          <Terminal size={14} />
          Systems Engineering Path
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-100">
          Crack open the <span className="text-red-500">architecture</span> of infrastructure software.
        </h1>
        <p className="text-lg text-zinc-400 leading-relaxed max-w-2xl">
          Progressively rebuild Redis from scratch in C++. Learn memory management, event loops, and distributed consensus by building real, working systems.
        </p>
        
        <div className="flex items-center gap-4 mt-4">
          <Link 
            to="/lesson/intro" 
            className="h-12 px-6 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium flex items-center gap-2 transition-colors"
          >
            Start Learning <ArrowRight size={18} />
          </Link>
          <button className="h-12 px-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium transition-colors border border-zinc-700">
            View Syllabus
          </button>
        </div>
      </section>

      {/* Grid of Modules */}
      <section className="grid md:grid-cols-2 gap-6">
        {CURRICULUM.map((module, idx) => {
           let Icon = Terminal;
           if (idx === 0) Icon = DatabaseZap;
           if (idx === 1) Icon = Network;
           if (idx === 2) Icon = Cpu;

           return (
            <div key={module.id} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                    <Icon size={120} />
                </div>
                <div className="relative z-10 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-300 mb-6 border border-zinc-700">
                        <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-100 mb-2">{module.title}</h3>
                    <p className="text-zinc-400 text-sm mb-8 leading-relaxed flex-1">
                        {module.description}
                    </p>
                    
                    <div className="space-y-1">
                        <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">Contents</div>
                        {module.lessons.slice(0, 3).map(lesson => (
                            <Link 
                                key={lesson.id} 
                                to={`/lesson/${lesson.id}`}
                                className="flex items-center justify-between py-2 text-sm text-zinc-300 hover:text-red-400 transition-colors group/link"
                            >
                                <span>{lesson.title}</span>
                                <ArrowRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity -translate-x-2 group-hover/link:translate-x-0 group-hover/link:duration-200" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
           )
        })}
      </section>

    </div>
  );
}
