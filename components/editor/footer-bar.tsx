"use client";
import React from "react";
import { Trash2, Download, Plus } from "lucide-react";
import { useEditorStore } from "@/hooks/use-editor";

interface FooterBarProps {
  onAddText: () => void;
}

export const FooterBar = ({ onAddText }: FooterBarProps) => {
  const { selectedObject, setSelectedObject, canvas } = useEditorStore();

  const onDownload = () => {
    if (!canvas) return;
    const bgImg = document.querySelector('img[alt="meme background"]') as HTMLImageElement;
    if (!bgImg) return;

    const tempCanvas = document.createElement("canvas");
    const ctx = tempCanvas.getContext("2d");
    if (!ctx) return;

    tempCanvas.width = canvas.getWidth();
    tempCanvas.height = canvas.getHeight();

    // 1. Draw Template
    ctx.drawImage(bgImg, 0, 0, tempCanvas.width, tempCanvas.height);
    
    // 2. Draw Fabric Text layer
    const fabricImg = new Image();
    fabricImg.onload = () => {
      ctx.drawImage(fabricImg, 0, 0);
      const link = document.createElement("a");
      link.download = "meme.png";
      link.href = tempCanvas.toDataURL("image/png");
      link.click();
    };
    fabricImg.src = canvas.toDataURL({ format: "png" });
  };

  return (
    <div className="bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-full flex items-center justify-between py-6 px-8 shadow-2xl">
      <div className="flex items-center gap-4">
        
        <button 
          disabled={!selectedObject}
          onClick={() => {
            if (!canvas || !selectedObject) return;
            canvas.remove(selectedObject);
            canvas.discardActiveObject();
            canvas.renderAll();
            setSelectedObject(null);
          }}
          className={`flex items-center border gap-2 px-6 py-2 rounded-lg transition-all ${
            selectedObject ? "text-red-500 border-red-500/30 hover:bg-red-500/10 active:scale-90" : "text-zinc-700 border-transparent opacity-20 cursor-not-allowed"
          }`}
        >
          <Trash2 className="w-6 h-6" />
          <span className="text-md font-bold uppercase tracking-wider">Delete</span>
        </button>

        <div className="w-[1px] h-8 bg-zinc-800 mx-2" />

        <button 
          onClick={onAddText}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium text-md uppercase tracking-[0.2em] flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg "
        >
          <Plus className="w-4 h-4" />
          Add Text
        </button>

        <button 
          onClick={onDownload}
          className="px-4 py-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-100 text-white hover:text-black rounded-lg font-medium text-md uppercase tracking-[0.2em] flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg "
        >
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>
    </div>
  );
};