import { InteractiveEditor } from "../../components/ui/InteractiveEditor";
import { ArrowLeft, ArrowRight, Activity, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "motion/react";

function GeohashVisualizer() {
   const [lat, setLat] = useState(37.7749);
   const [lng, setLng] = useState(-122.4194);

   // Simple mocked 1D representation for visualization
   const getHash = (val: number, min: number, max: number, bits: number) => {
       let code = "";
       let low = min;
       let high = max;
       for (let i = 0; i < bits; i++) {
           let mid = (low + high) / 2;
           if (val >= mid) {
               code += "1";
               low = mid;
           } else {
               code += "0";
               high = mid;
           }
       }
       return code;
   };

   const latBinary = getHash(lat, -90, 90, 8);
   const lngBinary = getHash(lng, -180, 180, 8);
   
   let interleaved = "";
   for(let i = 0; i<8; i++) {
       interleaved += lngBinary[i] + latBinary[i];
   }

   return (
       <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col space-y-6">
           <div className="flex gap-4">
              <div className="flex-1">
                 <label className="text-xs font-bold text-zinc-500 uppercase">Latitude</label>
                 <input type="range" min="-90" max="90" step="0.1" value={lat} onChange={e => setLat(parseFloat(e.target.value))} className="w-full mt-2" />
                 <div className="text-zinc-300 font-mono text-sm mt-1">{lat.toFixed(4)}</div>
              </div>
              <div className="flex-1">
                 <label className="text-xs font-bold text-zinc-500 uppercase">Longitude</label>
                 <input type="range" min="-180" max="180" step="0.1" value={lng} onChange={e => setLng(parseFloat(e.target.value))} className="w-full mt-2" />
                 <div className="text-zinc-300 font-mono text-sm mt-1">{lng.toFixed(4)}</div>
              </div>
           </div>
           
           <div className="pt-4 border-t border-zinc-800 flex flex-col gap-4">
               <div>
                   <div className="text-xs font-bold text-zinc-500 uppercase mb-2">Latitude Binary (8 bits)</div>
                   <div className="flex gap-1">{latBinary.split('').map((b,i) => <span key={i} className="w-6 h-6 flex items-center justify-center bg-blue-900/40 text-blue-400 rounded text-xs font-mono border border-blue-500/30">{b}</span>)}</div>
               </div>
               <div>
                   <div className="text-xs font-bold text-zinc-500 uppercase mb-2">Longitude Binary (8 bits)</div>
                   <div className="flex gap-1">{lngBinary.split('').map((b,i) => <span key={i} className="w-6 h-6 flex items-center justify-center bg-red-900/40 text-red-400 rounded text-xs font-mono border border-red-500/30">{b}</span>)}</div>
               </div>
               <div>
                   <div className="text-xs font-bold text-zinc-500 uppercase mb-2">Interleaved Geohash Binary</div>
                   <div className="flex gap-1 flex-wrap">
                       {interleaved.split('').map((b,i) => (
                           <motion.span 
                               initial={{ opacity: 0, y: 10 }}
                               animate={{ opacity: 1, y: 0 }}
                               transition={{ delay: i * 0.05 }}
                               key={i} 
                               className={`w-6 h-6 flex items-center justify-center rounded text-xs font-mono border ${i % 2 === 0 ? 'bg-red-900/40 text-red-400 border-red-500/30' : 'bg-blue-900/40 text-blue-400 border-blue-500/30'}`}
                           >
                               {b}
                           </motion.span>
                       ))}
                   </div>
               </div>
           </div>
       </div>
   );
}

export function GeoLesson() {
  const code = `// Redis Geo implementations use Sorted Sets (ZSET)
// Standard Geohashing: interleave lat/lng bits.

#include <iostream>
#include <vector>
#include <string>

std::string getGeohash(double lat, double lng) {
    // Simplified 8-bit interleave
    double lat_min = -90, lat_max = 90;
    double lng_min = -180, lng_max = 180;
    
    std::string lat_bits = "";
    std::string lng_bits = "";
    
    // Find Latitude bits
    for(int i=0; i<8; i++) {
        double mid = (lat_min + lat_max) / 2.0;
        if(lat >= mid) { lat_bits += "1"; lat_min = mid; }
        else { lat_bits += "0"; lat_max = mid; }
    }
    
    // Find Longitude bits
    for(int i=0; i<8; i++) {
        double mid = (lng_min + lng_max) / 2.0;
        if(lng >= mid) { lng_bits += "1"; lng_min = mid; }
        else { lng_bits += "0"; lng_max = mid; }
    }
    
    // Interleave: Longitude first, then Latitude
    std::string hash = "";
    for(int i=0; i<8; i++) {
        hash += lng_bits[i];
        hash += lat_bits[i];
    }
    return hash;
}

int main() {
    std::cout << getGeohash(37.7749, -122.4194) << std::endl;
    return 0;
}`;

  return (
    <div className="flex h-full">
      <div className="w-1/2 border-r border-zinc-800 overflow-y-auto p-8 lg:p-12 pb-32">
        <div className="max-w-2xl mx-auto space-y-12">
          
          <header className="space-y-4">
              <div className="text-red-500 font-semibold tracking-wider text-sm uppercase">Module II • Lesson 4</div>
              <h1 className="text-4xl font-bold text-zinc-100 tracking-tight">Geohash and Spatial Indexing</h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                  How does Redis find points within a 10km radius in O(log N) time? It converts 2D coordinates into 1D strings using Geohashing.
              </p>
          </header>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">Interleaving Bits</h2>
              <div className="prose prose-invert prose-zinc max-w-none text-zinc-400">
                  <p>
                      To query spatial data efficiently, Redis converts Longitude and Latitude numbers into a single 52-bit integer. It does this by interleaving the bits of the latitude and longitude.
                  </p>
                  <p>
                      Once you have this integer, you can store it as the `score` in a <strong>Sorted Set (Skip List)</strong>.
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-4">
                      <li>Points physically close to each other on Earth will often have similar Geohash prefixes.</li>
                      <li>To find all places within a certain rectangle, Redis just performs a standard `ZRANGEBYSCORE` query on the Sorted Set!</li>
                  </ul>
              </div>
          </section>

          <section className="space-y-6">
              <h2 className="text-2xl font-bold text-zinc-200">Geohash Visualization</h2>
              <GeohashVisualizer />
          </section>

          <div className="flex border-t border-zinc-800 pt-8 justify-between">
              <Link to="/" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm font-medium">
                  <ArrowLeft size={16} /> Back
              </Link>
          </div>
        </div>
      </div>

      <div className="w-1/2 bg-[#09090b] flex flex-col h-full border-l border-zinc-900 shadow-2xl p-6">
         <div className="h-full flex flex-col pt-4">
             <div className="flex items-center gap-2 mb-4">
                 <MapPin size={16} className="text-emerald-500" />
                 <h3 className="text-sm font-semibold text-zinc-300">Exercise: Interleave Geographic Bits</h3>
             </div>
             <p className="text-zinc-400 text-sm mb-6 max-w-xl">
                 This code computes a 16-bit approximated geohash. Redis uses a 52-bit integer for incredibly high precision (within ~60 centimeters).
             </p>
             <div className="flex-1 min-h-0">
                 <InteractiveEditor 
                    initialCode={code} 
                    expectedOutput={"0101001111000111"}
                 />
             </div>
         </div>
      </div>
    </div>
  );
}
