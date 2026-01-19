"use client";
import React from "react";
import { Upload, XCircle } from "lucide-react";
import { useEditorStore } from "@/hooks/use-editor";

const TEMPLATES = [
  { id: "1", url: "/assets/meme-1.jpg" }, { id: "2", url: "/assets/meme-2.jpg" },
  { id: "3", url: "/assets/meme-3.jpg" }, { id: "4", url: "/assets/meme-4.jpg" },
  { id: "5", url: "/assets/meme-5.jpg" }, { id: "6", url: "/assets/meme-6.jpg" },
  { id: "7", url: "/assets/meme-7.jpg" }, { id: "8", url: "/assets/meme-8.jpg" },
  { id: "9", url: "/assets/meme-9.jpg" }, { id: "10", url: "/assets/meme-10.jpg" },
  { id: "11", url: "/assets/meme-11.jpg" }, { id: "12", url: "/assets/meme-12.jpg" },
  { id: "13", url: "/assets/meme-13.jpg" }, { id: "14", url: "/assets/meme-14.png" },
  { id: "15", url: "/assets/meme-15.jpg" }, { id: "16", url: "/assets/meme-16.png" },
];

interface SidebarProps {
  onImageSelect: (url: string | null) => void; // Allow null to clear
}

export const Sidebar = ({ onImageSelect }: SidebarProps) => {
  // Get canvas and setters from the global store
  const { canvas, setHasImage, setSelectedObject } = useEditorStore();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (f) => {
        const url = f.target?.result as string;
        onImageSelect(url);
        setHasImage(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    if (!canvas) return;

    // 1. Remove all fabric objects (text, stickers, etc.)
    canvas.clear();
    
    // 2. Clear background state in parent (removes the <img> tag)
    onImageSelect(null); 
    
    // 3. Update store states
    setHasImage(false);
    setSelectedObject(null);
    
    // 4. Reset canvas background and re-render
    canvas.setBackgroundColor("transparent", canvas.renderAll.bind(canvas));
  };

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 p-4 bg-zinc-950 border border-zinc-800 rounded-3xl items-center shadow-2xl max-h-[80vh]">
      
      {/* UPLOAD SECTION */}
      <label className="group cursor-pointer flex flex-col items-center gap-1 mt-2 shrink-0">
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-500 group-hover:bg-purple-600 group-hover:text-white transition-all">
          <Upload className="w-6 h-6" />
        </div>
        <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload}/>
        <span className="text-lg font-bold text-zinc-600 uppercase tracking-tighter">Upload</span>
      </label>

      <div className="w-8 h-[1px] bg-zinc-800 shrink-0" />

      {/* TEMPLATES GRID */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-2">
        <div className="grid grid-cols-1 gap-3">
          {TEMPLATES.map((t) => (
            <button 
              key={t.id} 
              onClick={() => {
                onImageSelect(t.url);
                setHasImage(true);
              }} 
              className="w-16 h-12 rounded-lg border border-zinc-800 hover:border-purple-500 overflow-hidden bg-zinc-900 transition-all active:scale-90"
            >
              <img 
                src={t.url} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" 
                alt="meme template" 
                onError={(e) => (e.currentTarget.parentElement!.style.display = 'none')}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="w-8 h-[1px] bg-zinc-800 shrink-0" />

      {/* CLEAR SECTION */}
      <button 
        onClick={handleClear} 
        className="mb-2 flex flex-col items-center gap-1 group shrink-0"
      >
        <XCircle className="w-6 h-6 text-zinc-600 group-hover:text-red-500 transition-colors" />
        <span className="text-lg font-bold text-zinc-600 uppercase tracking-tighter">Clear</span>
      </button>
    </div>
  );
};