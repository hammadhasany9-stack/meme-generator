"use client";
import { useEffect, useRef, useState } from "react";
import { fabric } from "fabric";
import { useEditorStore } from "@/hooks/use-editor";

import { Sidebar } from "./sidebar";
import { FooterBar } from "./footer-bar";
import { Navbar } from "./navbar";

export const Canvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null);
  
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [canvasSize, setCanvasSize] = useState({ width: 500, height: 500 });
  
  const { setSelectedObject, setCanvas, setHasImage } = useEditorStore();

  // 1. Initialize Fabric Canvas
  useEffect(() => {
    if (!canvasRef.current || fabricCanvasRef.current) return;

    const canvas = new fabric.Canvas(canvasRef.current, {
      width: 500,
      height: 500,
      backgroundColor: "transparent",
      preserveObjectStacking: true,
    });

    // Selection Event Listeners
    canvas.on("selection:created", (e) => setSelectedObject(e.selected?.[0] || null));
    canvas.on("selection:updated", (e) => setSelectedObject(e.selected?.[0] || null));
    canvas.on("selection:cleared", () => setSelectedObject(null));

    fabricCanvasRef.current = canvas;
    setCanvas(canvas);

    return () => {
      canvas.dispose();
      fabricCanvasRef.current = null;
      setCanvas(null);
    };
  }, [setCanvas, setSelectedObject]);

  // 2. Sync Resize logic
  useEffect(() => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.setDimensions({ 
        width: canvasSize.width, 
        height: canvasSize.height 
      });
      fabricCanvasRef.current.renderAll();
    }
  }, [canvasSize.width, canvasSize.height]);

  const handleImageSelect = (url: string | null) => {
    if (!url) {
      setBgImage(null);
      setHasImage(false);
      setCanvasSize({ width: 500, height: 500 });
      return;
    }

    const img = new Image();
    img.src = url;
    img.onload = () => {
      // Offset for Navbar (64px) and Footer (approx 150px)
      const maxWidth = window.innerWidth * 0.75;
      const maxHeight = window.innerHeight * 0.6;
      
      const ratio = Math.min(maxWidth / img.width, maxHeight / img.height);
      const newWidth = Math.floor(img.width * ratio);
      const newHeight = Math.floor(img.height * ratio);

      setCanvasSize({ width: newWidth, height: newHeight });
      setBgImage(url);
      setHasImage(true);
    };
  };

  const addText = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const text = new fabric.IText("EDIT TEXT", {
      left: canvas.getWidth() / 2,
      top: canvas.getHeight() / 2,
      originX: "center",
      originY: "center",
      fontFamily: "Impact",
      fill: "#ffffff",
      fontSize: 50,
      stroke: "#000000",
      strokeWidth: 2,
      selectable: true,
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
  };

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center overflow-hidden">
      {/* 1. TOP NAVBAR */}
      <Navbar />

      {/* 2. SIDEBAR - Stays fixed on left */}
      <Sidebar onImageSelect={handleImageSelect} />

      {/* 3. MAIN EDITOR AREA */}
      <div className="flex flex-col items-center justify-center mt-16 mb-24">
        <div 
          className="relative border-[10px] border-zinc-900 bg-zinc-900 shadow-2xl transition-all duration-300"
          style={{ width: canvasSize.width, height: canvasSize.height }}
        >
          {/* Background Meme Template */}
          {bgImage && (
            <img 
              src={bgImage} 
              alt="meme background"
              className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
              style={{ objectFit: 'contain' }}
            />
          )}

          {/* Interaction Layer (Fabric) */}
          <div className="absolute inset-0 z-10">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </div>

      {/* 4. FOOTER BAR - Stays fixed on bottom */}
      <div className="fixed bottom-10 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <div className="pointer-events-auto">
          <FooterBar onAddText={addText} />
        </div>
      </div>
    </div>
  );
};