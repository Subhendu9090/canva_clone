"use client";
import { centerCanvas } from "@/fabric/fabric-utils";
import { create } from "zustand";

interface EditorPageState {
  canvas: any | null;
  designId: string | null;
  setCanvas: (canvas: any) => void;
  setDesignId: (id: string) => void;
  resetStore: () => void;
  isEditing: boolean;
  setIsEditing: (editing: boolean) => void;
  name: string;
  setName: (value: string) => void;
}

export const useEditorPage = create<EditorPageState>((set, get) => ({
  canvas: null,
  designId: null,
  isEditing: false,
  name: "Untitled-Design",
  setCanvas: (canvas) => {
    set({ canvas });
    if (canvas) {
      centerCanvas(canvas);
    }
  },

  setDesignId: (id) => set({ designId: id }),
  setIsEditing: (editing: boolean) => set({ isEditing: editing }),
  setName: (value: string) => set({ name: value }),
  resetStore: () => {
    set({ canvas: null, designId: null });
  },
}));
