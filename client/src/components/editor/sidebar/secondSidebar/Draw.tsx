"use client";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Brush,
  Droplet,
  Eraser,
  Minus,
  Palette,
  Plus,
  ToolCase,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { colors } from "./setthing";
import { Slider } from "@/components/ui/slider";
import { useEditorPage } from "@/store";
import { PencilBrush } from "fabric";

function Draw() {
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#000");
  const [brushSize, setBrushSize] = useState(10);
  const brushOptions = [
    { label: "Small", size: 5 },
    { label: "Medium", size: 10 },
    { label: "Large", size: 20 },
    { label: "Extra Large", size: 30 },
  ];
  const [opacity, setOpacity] = useState(100);
  const [isErasing, setIsErasing] = useState(false);
  const { canvas } = useEditorPage();

  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const updateDrawingSettings = () => {
    if (!canvas) return;

    try {
      // Enable/disable drawing mode
      canvas.isDrawingMode = isDrawingMode;

      if (isDrawingMode) {
        // If brush not initialized, create one
        if (!canvas.freeDrawingBrush) {
          canvas.freeDrawingBrush = new PencilBrush(canvas);
        }

        const brush = canvas.freeDrawingBrush as PencilBrush;

        // Set brush properties
        brush.color = isErasing
          ? "#ffffff"
          : hexToRgba(selectedColor, opacity / 100);
        brush.width = brushSize;
        // brush.opacity = opacity / 100;
      }

      canvas.renderAll();
    } catch (error) {
      console.log("Error updating drawing settings", error);
    }
  };

  // 🌀 Update canvas whenever states change
  useEffect(() => {
    updateDrawingSettings();
  }, [isDrawingMode, brushSize, selectedColor, opacity, isErasing, canvas]);

  return (
    <div className="w-full space-y-4">
      <Button
        className={`w-full ${
          isDrawingMode ? "bg-black text-amber-50" : "bg-gray-200 text-black"
        }`}
        onClick={() => setIsDrawingMode(!isDrawingMode)}
      >
        {isDrawingMode ? "Exist From Drawing Mode" : "Enter Into Drawing Mode"}
      </Button>
      {isDrawingMode && (
        <Tabs defaultValue="account" className="w-full">
          <TabsList className="w-full">
            <TabsTrigger value="color">
              <Palette />
              Colors
            </TabsTrigger>
            <TabsTrigger value="brush">
              <Brush />
              Brush
            </TabsTrigger>
            <TabsTrigger value="tools">
              <ToolCase />
              Tools
            </TabsTrigger>
          </TabsList>
          <TabsContent value="color">
            <div className="space-y-2">
              <div className=" flex w-full justify-between items-center">
                <label className=" text-lg font-semibold">Color Palate</label>
                <Button
                  className="rounded-full w-4 h-4"
                  style={{ backgroundColor: selectedColor }}
                />
              </div>
              {/* Color palette */}
              <div className="grid grid-cols-5 gap-3 w-full">
                {colors.map((color, index) => (
                  <Button
                    key={index}
                    title={color}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                    className={`
                       w-10 h-10 rounded-full transition-all duration-300 shadow-md
                       hover:scale-110 hover:shadow-lg active:scale-95
                      ${
                        selectedColor === color
                          ? "ring-2 ring-green-400 ring-offset-2"
                          : "ring-1 ring-gray-200"
                      }
                            `}
                  />
                ))}
              </div>
              <div className=" flex flex-col gap-3 items-start w-full mt-4">
                <div className=" flex justify-between w-full">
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
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="brush" className="space-y-6 p-4">
            {/* Title */}
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Brush className="w-5 h-5 text-gray-600" />
              Brush Settings
            </h2>

            {/* Brush Size Control */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setBrushSize((s) => Math.max(1, s - 1))}
              >
                <Minus className="w-4 h-4" />
              </Button>

              <Slider
                value={[brushSize]}
                onValueChange={(val) => setBrushSize(val[0])}
                min={1}
                max={50}
                step={1}
                className="flex-1"
              />

              <Button
                variant="outline"
                size="icon"
                onClick={() => setBrushSize((s) => Math.min(50, s + 1))}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* Predefined Brush Options */}
            <div className="grid grid-cols-2 gap-4">
              {brushOptions.map((option) => (
                <Button
                  key={option.size}
                  variant={brushSize === option.size ? "default" : "outline"}
                  className=""
                  onClick={() => setBrushSize(option.size)}
                >
                  {option.label}
                </Button>
              ))}
            </div>

            {/* Opacity Control */}
            <div className="space-y-3">
              <h3 className="text-md font-medium flex items-center gap-2">
                <Droplet className="w-5 h-5 text-blue-500" />
                Opacity: {opacity}%
              </h3>
              <Slider
                value={[opacity]}
                onValueChange={(val) => setOpacity(val[0])}
                min={0}
                max={100}
                step={1}
              />
            </div>
          </TabsContent>
          <TabsContent value="tools" className="p-4 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Eraser className="w-5 h-5 text-gray-600" />
              Tools
            </h2>

            <Button
              variant={isErasing ? "destructive" : "default"}
              className="w-full h-12 rounded-xl flex items-center justify-center gap-2 transition-all"
              onClick={() => setIsErasing((prev) => !prev)}
            >
              <Eraser className="w-5 h-5" />
              {isErasing ? "Disable Eraser" : "Enable Eraser"}
            </Button>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}

export default Draw;
