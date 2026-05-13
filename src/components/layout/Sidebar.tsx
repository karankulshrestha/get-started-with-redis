import { NavLink } from "react-router-dom";
import { CURRICULUM } from "../../data/curriculum";
import { cn } from "../../lib/utils";
import { CheckCircle, Circle, Code2 } from "lucide-react";

export function Sidebar() {
  return (
    <aside className="w-72 border-r border-zinc-800 bg-zinc-900/50 hidden md:flex flex-col shrink-0 flex-col h-full overflow-y-auto">
      <div className="p-6">
        <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-zinc-800/50 border border-zinc-700/50 text-xs font-mono text-zinc-400 mb-8">
            <Code2 size={14} className="text-zinc-500" />
            <span>C++17 | Systems</span>
        </div>

        <nav className="space-y-8">
          {CURRICULUM.map((module) => (
            <div key={module.id} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 px-2">
                {module.title}
              </h3>
              <div className="space-y-1">
                {module.lessons.map((lesson) => (
                  <NavLink
                    key={lesson.id}
                    to={`/lesson/${lesson.id}`}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between px-2 py-2 rounded-lg text-sm transition-colors group",
                        isActive
                          ? "bg-zinc-800/80 text-zinc-100 font-medium shadow-sm border border-zinc-700/50"
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40"
                      )
                    }
                  >
                    <div className="flex items-center gap-3 truncate">
                      {lesson.isCompleted ? (
                        <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                      ) : (
                        <Circle size={16} className="text-zinc-700 group-hover:text-zinc-500 transition-colors shrink-0" />
                      )}
                      <span className="truncate">{lesson.title}</span>
                    </div>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
