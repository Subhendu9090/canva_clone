"use client";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEditorPage } from "@/store";
import { Palette } from "lucide-react";
import React, { useState } from "react";

// 30 Figma-style colors
export const colors = [
  "#FF5630",
  "#FF7452",
  "#FF8B00",
  "#FFC400",
  "#36B37E",
  "#00B8D9",
  "#0065FF",
  "#6554C0",
  "#C0A5FF",
  "#FF5CCC",
  "#F8BBD0",
  "#FFD6A5",
  "#A5FFD6",
  "#A5C8FF",
  "#E6A5FF",
  "#FFA5B8",
  "#B8FFA5",
  "#D6A5FF",
  "#FFD6E6",
  "#A5E6FF",
  "#FFED85",
  "#FFB347",
  "#F77F00",
  "#D62828",
  "#6A4C93",
  "#1982C4",
  "#8AC926",
  "#FFCA3A",
  "#FF595E",
  "#1982A4",
];

function Setting() {
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const {canvas}= useEditorPage()
  const handelApplyChanges=()=>{
    if (!canvas) {
      return
    }
    canvas.set({"backgroundColor":selectedColor});
    canvas.renderAll()
  }
  return (
    <TooltipProvider>
      <div className="flex flex-col gap-4 items-center">
        {/* Background color option label */}
        <div className="flex gap-3 items-center">
          <Palette className="text-pink-500 w-6 h-6" />
          <span className="text-lg font-bold">Choose Background Color</span>
        </div>

        {/* Color palette */}
        <div className="grid grid-cols-6 gap-3 w-full">
          {colors.map((color, index) => (
            <Tooltip key={index} >
              <TooltipTrigger asChild>
                <button
                  className={`w-8 h-8 rounded  ${color===selectedColor?"border-2 border-black":""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                />
              </TooltipTrigger>
              <TooltipContent>
                <p>{color}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        <div className=" flex flex-col gap-3 items-start w-full">
          <input
            type="color"
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            className="w-16 h-10 border border-gray-300 rounded cursor-pointer"
          />

          {/* Hex code input */}
          <input
            type="text"
            value={selectedColor}
            onChange={(e) => setSelectedColor(e.target.value)}
            className="w-28 px-2 py-1 border border-gray-300 rounded text-sm font-mono"
          />

          {/* Apply button */}
          <Button onClick={handelApplyChanges}>Apply Changes</Button>
        </div>
      </div>
    </TooltipProvider>
  );
}

export default Setting;
