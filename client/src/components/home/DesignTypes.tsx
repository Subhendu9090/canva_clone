import React from "react";
import { Button } from "@/components/ui/button";
import {
  Youtube,
  Palette,
  Image,
  Type,
  Brush,
  GalleryHorizontal,
  Sticker,
  Printer,
  Sparkles,
  ImagePlus,
  Upload,
} from "lucide-react";

export const designTypes = [
  { label: "YouTube Thumbnail", icon: Youtube, bgColor: "bg-red-200" },
  { label: "Logo Design", icon: Brush, bgColor: "bg-yellow-200" },
  { label: "Color Palette", icon: Palette, bgColor: "bg-blue-200" },
  { label: "Typography", icon: Type, bgColor: "bg-green-200" },
  { label: "Social Media", icon: GalleryHorizontal, bgColor: "bg-pink-200" },
  { label: "Sticker", icon: Sticker, bgColor: "bg-purple-200" },
  { label: "Printables", icon: Printer, bgColor: "bg-orange-200" },
  { label: "AI Background", icon: Sparkles, bgColor: "bg-teal-200" },
  { label: "AI Image Gen", icon: ImagePlus, bgColor: "bg-indigo-200" },
  { label: "Upload", icon: Upload, bgColor: "bg-gray-200" },
];

function DesignTypes() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-4">
        {designTypes.map((item,i) => {
          const Icon = item.icon;
          return (
            <div key={i} className=" flex flex-col items-center gap-1">
              <div
                className={` p-4  text-center shadow-sm hover:shadow-md transition rounded-full ${item.bgColor}`}
              >
                <Icon className="w-6 h-6 text-gray-900" />
              </div>
              <span className="text-xs">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DesignTypes;
