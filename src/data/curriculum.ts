export type Lesson = {
  id: string;
  title: string;
  duration: string;
  isCompleted?: boolean;
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

export const CURRICULUM: Module[] = [
  {
    id: "foundations",
    title: "I. Data Structures & Memory",
    description: "Discover how Redis manages memory efficiently and why standard C types aren't enough.",
    lessons: [
      { id: "intro", title: "Why Rebuild Redis?", duration: "5 min" },
      { id: "sds", title: "Simple Dynamic Strings (SDS)", duration: "25 min" },
      { id: "dict", title: "Hash Tables & Dictionaries", duration: "35 min" },
      { id: "skiplist", title: "Skip Lists for ZSETS", duration: "40 min" },
      { id: "memory", title: "Jemalloc & Memory Fragmentation", duration: "30 min" },
    ],
  },
  {
    id: "algorithms",
    title: "II. Advanced Algorithms",
    description: "Probabilistic data structures and eviction strategies.",
    lessons: [
      { id: "lru", title: "LRU & LFU Eviction Algorithms", duration: "45 min" },
      { id: "hll", title: "HyperLogLog: Cardinality Estimation", duration: "35 min" },
      { id: "bloom", title: "Bloom Filters", duration: "30 min" },
      { id: "geo", title: "Geohash and Spatial Indexing", duration: "40 min" },
    ],
  },
  {
    id: "networking",
    title: "III. Networking & Event Loops",
    description: "Build the beating heart of Redis: a single-threaded asynchronous reactor.",
    lessons: [
      { id: "sockets", title: "Socket Programming Fast-Track", duration: "20 min" },
      { id: "reactor", title: "The Reactor Pattern", duration: "30 min" },
      { id: "epoll", title: "Multiplexing with epoll/kqueue", duration: "45 min" },
      { id: "ae", title: "Building 'ae' Event Loop", duration: "60 min" },
    ],
  },
  {
    id: "persistence",
    title: "IV. Persistence Engines",
    description: "How an in-memory database survives power failures.",
    lessons: [
      { id: "rdb", title: "RDB Snapshots & Copy-on-Write", duration: "45 min" },
      { id: "aof", title: "Append Only File Logging", duration: "35 min" },
      { id: "io", title: "Disk I/O and fsync tradeoffs", duration: "25 min" },
    ],
  },
  {
    id: "distributed",
    title: "V. Distributed Systems",
    description: "Scaling beyond a single CPU and a single machine.",
    lessons: [
      { id: "repl", title: "Replication & Synchronization", duration: "50 min" },
      { id: "sentinel", title: "High Availability (Sentinel)", duration: "40 min" },
      { id: "cluster", title: "Redis Cluster & Sharding", duration: "60 min" },
      { id: "gossip", title: "The Gossip Protocol", duration: "45 min" },
    ],
  },
];
