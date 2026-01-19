import { create } from "zustand";

interface EditorState {
  // Track the background image status
  hasImage: boolean;
  setHasImage: (value: boolean) => void;

  // Track the currently selected object (Text, Image, etc.)
  selectedObject: any | null;
  setSelectedObject: (obj: any) => void;

  // Global Canvas reference (Optional, helps in complex apps)
  canvas: any | null;
  setCanvas: (canvas: any) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  // Initial States
  hasImage: false,
  selectedObject: null,
  canvas: null,

  // Actions
  setHasImage: (value) => set({ hasImage: value }),
  
  setSelectedObject: (obj) => set({ selectedObject: obj }),
  
  setCanvas: (canvas) => set({ canvas }),
}));