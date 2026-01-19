"use client";
import React from "react";
import { Trash2, Type, Palette, ChevronDown } from "lucide-react";
import { useEditorStore } from "@/hooks/use-editor";

export const Footer = ({ canvas }: { canvas: any }) => {
  const { selectedObject, setSelectedObject } = useEditorStore();

  // Helper to update text properties
  const updateText = (key: string, value: any) => {
    if (!selectedObject || !canvas) return;
    selectedObject.set(key, value);
    canvas.renderAll();
    // Force store update
    setSelectedObject({ ...selectedObject });
  };

  const isText = selectedObject?.type === "i-text" || selectedObject?.type === "text";

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-fit min-w-[400px] h-14 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-center px-4 gap-6 shadow-2xl">
      
      {/* 1. Text Customization Section (Only visible if text is selected) */}
      {isText ? (
        <div className="flex items-center gap-4 border-r border-zinc-800 pr-6">
          {/* Color Picker */}
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-zinc-500" />
            <input 
              type="color" 
              value={selectedObject.fill as string}
              onChange={(e) => updateText("fill", e.target.value)}
              className="w-6 h-6 rounded bg-transparent border-none cursor-pointer"
            />
          </div>

          {/* Font Size */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-zinc-500 uppercase">Size</span>
            <input 
              type="number" 
              className="w-12 bg-zinc-900 border border-zinc-800 rounded px-1 text-xs text-white"
              value={Math.round(selectedObject.fontSize || 20)}
              onChange={(e) => updateText("fontSize", parseInt(e.target.value))}
            />
          </div>

          {/* Font Family */}
          <select 
            className="bg-zinc-900 border border-zinc-800 rounded text-[11px] text-white px-2 py-1 outline-none"
            value={selectedObject.fontFamily}
            onChange={(e) => updateText("fontFamily", e.target.value)}
          >
            <option value="Arial">Arial</option>
            <option value="Impact">Impact</option>
            <option value="Courier New">Courier</option>
            <option value="Comic Sans MS">Comic Sans</option>
          </select>
        </div>
      ) : (
        <div className="flex-1 text-zinc-600 text-[10px] uppercase font-bold tracking-widest">
          Select an element to edit
        </div>
      )}

      {/* 2. Trash Button (Disabled when text is NOT selected, per your request) */}
      {/* Note: I kept it active ONLY when text is selected as you asked */}
      <button 
        disabled={!isText}
        onClick={() => {
          canvas.remove(selectedObject);
          canvas.discardActiveObject();
          setSelectedObject(null);
        }}
        className={`flex items-center gap-2 transition-all ${
          isText ? "text-zinc-400 hover:text-red-500 cursor-pointer" : "text-zinc-800 cursor-not-allowed"
        }`}
      >
        <Trash2 className="w-5 h-5" />
        <span className="text-[10px] font-bold uppercase">Delete</span>
      </button>
    </div>
  );
};