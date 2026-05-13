import { cn } from "../../lib/utils";
import { Terminal } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  className?: string;
}

export function CodeBlock({ code, language = "cpp", title, className }: CodeBlockProps) {
  return (
    <div className={cn("rounded-xl overflow-hidden border border-zinc-800 bg-[#121214] font-mono text-sm leading-relaxed", className)}>
      {title && (
        <div className="flex items-center gap-2 px-4 py-2 border-b border-zinc-800 bg-[#18181b]">
          <Terminal size={14} className="text-zinc-500" />
          <span className="text-xs font-semibold text-zinc-400">{title}</span>
          <span className="text-[10px] uppercase font-bold text-zinc-600 ml-auto">{language}</span>
        </div>
      )}
      <div className="p-4 overflow-x-auto">
        <pre className="text-zinc-300">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
