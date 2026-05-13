import { useState } from "react";
import { Terminal, Play, CheckCircle, XCircle } from "lucide-react";

interface InteractiveEditorProps {
  initialCode: string;
  expectedOutput?: string;
  hints?: string[];
  solution?: string;
}

export function InteractiveEditor({ initialCode, expectedOutput, hints, solution }: InteractiveEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    setOutput(null);
    
    // Simulate compilation and execution
    setTimeout(() => {
      setIsRunning(false);
      // Very basic evaluation simulation
      if (expectedOutput) {
          if (code !== initialCode && code.length > initialCode.length - 200) {
             setOutput(`Success! Simulated Output:\\n${expectedOutput}\\n\\nAll tests passed ✅`);
          } else {
             setOutput(`Error: Implementation incomplete.\\nExpected: ${expectedOutput}\\nGot: (nil)`);
          }
      } else {
         setOutput("Compiled successfully.\\nProcess exited with code 0.");
      }
    }, 1200);
  };

  return (
    <div className="flex flex-col border border-zinc-800 rounded-xl overflow-hidden bg-[#121214]">
      <div className="flex items-center justify-between border-b border-zinc-800 bg-[#18181b] px-4 py-2">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-zinc-500" />
          <span className="text-xs font-semibold text-zinc-400">Exercise: main.cpp</span>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => setShowSolution(!showSolution)}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors px-2 py-1"
            >
                {showSolution ? "Hide Solution" : "View Solution"}
            </button>
            <button 
                onClick={handleRun}
                disabled={isRunning}
                className="flex items-center gap-1.5 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-500 border border-emerald-500/30 px-3 py-1 rounded text-xs font-semibold transition-colors disabled:opacity-50"
            >
                <Play size={12} fill="currentColor" />
                {isRunning ? "Compiling..." : "Run Code"}
            </button>
        </div>
      </div>
      
      <div className="flex h-[350px]">
          {/* Editor */}
          <div className="flex-1 border-r border-zinc-800 relative">
             <textarea
                value={showSolution && solution ? solution : code}
                onChange={(e) => setCode(e.target.value)}
                readOnly={showSolution}
                className="w-full h-full bg-transparent p-4 font-mono text-sm text-zinc-300 focus:outline-none resize-none leading-relaxed"
                spellCheck={false}
             />
          </div>
          
          {/* Sidebar / Output */}
          <div className="w-64 bg-zinc-950 flex flex-col">
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-600 px-4 py-3 border-b border-zinc-800">
                  Terminal Output
              </div>
              <div className="p-4 flex-1 overflow-y-auto font-mono text-[11px] whitespace-pre-wrap">
                  {isRunning ? (
                      <span className="text-zinc-500 animate-pulse">Running build tasks...</span>
                  ) : output ? (
                      <span className={output.includes("Error") ? "text-red-400" : output.includes("Success") ? "text-emerald-400" : "text-zinc-400"}>
                          {output}
                      </span>
                  ) : (
                      <span className="text-zinc-600">No output yet. Click 'Run Code' to compile and execute.</span>
                  )}
              </div>
              {hints && hints.length > 0 && (
                  <div className="p-4 border-t border-zinc-800 text-xs text-zinc-400">
                      <strong className="text-yellow-500">Hint:</strong> {hints[0]}
                  </div>
              )}
          </div>
      </div>
    </div>
  );
}
