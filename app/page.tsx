"use client";

import React from "react";
import { Canvas } from "@/components/editor/canvas";

export default function Home() {
  return (
    // Removed justify-center and items-center from main to prevent "trapping" the UI
    <main className="relative min-h-screen bg-zinc-950 text-white overflow-hidden">
      
    
      {/* 2. PURPLE BACKGROUND GLOW */}
      <div className="absolute pointer-events-none opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/40 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[150px]" />
      </div>

      {/* 3. CANVAS WORKSPACE - Set to full screen */}
      <div className=" relative z-10 w-full h-screen">
        <Canvas />
      </div>

   
    </main>
  );
}