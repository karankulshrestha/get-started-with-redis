import { useParams, Link } from "react-router-dom";
import { SDSLesson } from "./content/SDSLesson";
import { RDBLesson } from "./content/RDBLesson";
import { SocketsLesson } from "./content/SocketsLesson";
import { IntroLesson } from "./content/IntroLesson";
import { SkipListLesson } from "./content/SkipListLesson";
import { DictLesson } from "./content/DictLesson";
import { EventLoopLesson } from "./content/EventLoopLesson";
import { PersistenceLesson } from "./content/PersistenceLesson";
import { DistributedLesson } from "./content/DistributedLesson";
import { LRULesson } from "./content/LRULesson";
import { BloomLesson } from "./content/BloomLesson";
import { GeoLesson } from "./content/GeoLesson";
import { HLLLesson } from "./content/HLLLesson";
import { MemoryLesson } from "./content/MemoryLesson";
import { CURRICULUM } from "../data/curriculum";
import { BookOpen, ArrowLeft, ArrowRight } from "lucide-react";

export function LessonView() {
  const { lessonId } = useParams();

  // Specifically render the detailed lessons
  if (lessonId === "intro") return <IntroLesson />;
  if (lessonId === "sds") return <SDSLesson />;
  if (lessonId === "dict") return <DictLesson />;
  if (lessonId === "skiplist") return <SkipListLesson />;
  if (lessonId === "memory") return <MemoryLesson />;
  
  if (lessonId === "lru") return <LRULesson />;
  if (lessonId === "bloom") return <BloomLesson />;
  if (lessonId === "hll") return <HLLLesson />;
  if (lessonId === "geo") return <GeoLesson />;

  if (lessonId === "sockets") return <SocketsLesson />;
  if (lessonId === "reactor") return <EventLoopLesson id="reactor" title="The Reactor Pattern" />;
  if (lessonId === "epoll") return <EventLoopLesson id="epoll" title="Multiplexing with epoll/kqueue" />;
  if (lessonId === "ae") return <EventLoopLesson id="ae" title="Building 'ae' Event Loop" />;
  
  if (lessonId === "rdb") return <RDBLesson />;
  if (lessonId === "aof") return <PersistenceLesson id="aof" title="Append Only File Logging" />;
  if (lessonId === "io") return <PersistenceLesson id="io" title="Disk I/O and fsync tradeoffs" />;
  
  if (lessonId === "repl") return <DistributedLesson id="repl" title="Replication & Synchronization" />;
  if (lessonId === "sentinel") return <DistributedLesson id="sentinel" title="High Availability (Sentinel)" />;
  if (lessonId === "cluster") return <DistributedLesson id="cluster" title="Redis Cluster & Sharding" />;
  if (lessonId === "gossip") return <DistributedLesson id="gossip" title="The Gossip Protocol" />;

  // Find the lesson in curriculum
  let currentLesson = null;
  let currentModule = null;
  let prevLesson = null;
  let nextLesson = null;

  const allLessons = CURRICULUM.flatMap(m => m.lessons.map(l => ({ ...l, moduleTitle: m.title })));
  const index = allLessons.findIndex(l => l.id === lessonId);
  
  if (index !== -1) {
    currentLesson = allLessons[index];
    currentModule = CURRICULUM.find(m => m.lessons.some(l => l.id === lessonId));
    if (index > 0) prevLesson = allLessons[index - 1];
    if (index < allLessons.length - 1) nextLesson = allLessons[index + 1];
  }

  if (!currentLesson || !currentModule) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-3.5rem)] text-zinc-500 gap-4">
        <h2 className="text-xl font-medium text-zinc-300">Lesson Not Found</h2>
        <p>The lesson "{lessonId}" does not exist in the curriculum.</p>
        <Link to="/" className="text-red-500 hover:text-red-400 mt-4">Return to Dashboard</Link>
      </div>
    );
  }

  // Generic fallback for lessons that are not yet implemented with interactive tools
  return (
    <div className="flex h-full">
      {/* Content Pane */}
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">{currentLesson.moduleTitle}</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">{currentLesson.title}</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  This lesson is part of the interactive curriculum. You will explore the architectural decisions and implementation details for this component.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">Core Concepts</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>In this module, we will explore:</p>
                  <ul className="list-disc pl-6 space-y-2 mt-4 text-zinc-300">
                      <li>The primary problem this data structure or system solves.</li>
                      <li>Why standard approaches fail at Redis's scale.</li>
                      <li>How to implement a simplified version in C/C++.</li>
                      <li>Performance and memory tradeoffs.</li>
                  </ul>
              </div>
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              {prevLesson ? (
                  <Link to={`/lesson/${prevLesson.id}`} className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                      <ArrowLeft size={16} /> Previous: {prevLesson.title}
                  </Link>
              ) : <div />}
              {nextLesson ? (
                  <Link to={`/lesson/${nextLesson.id}`} className="flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors text-sm font-medium">
                      Next: {nextLesson.title} <ArrowRight size={16} />
                  </Link>
              ) : <div />}
          </div>
        </div>
      </div>

      {/* Code & Interactive Pane */}
      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl items-center justify-center text-center p-8">
         <BookOpen size={48} className="text-zinc-800 mb-6" />
         <h3 className="text-xl font-medium text-zinc-400 mb-2">Interactive Workspace</h3>
         <p className="text-zinc-500 text-sm max-w-sm">
             The interactive visualization and code examples for <strong>{currentLesson.title}</strong> are being constructed.
         </p>
      </div>
    </div>
  );
}
