import React from "react";
import { Button } from "@/components/ui/button";
import { Sparkle } from "lucide-react";

function AiFeatures() {
  return (
    <div className="bg-gradient-to-br from-gray-200 via-white to-blue-200 p-6 rounded-xl shadow-md">
      <div className="max-w-2xl mx-auto text-center space-y-2">
        <div className="text-2xl sm:text-3xl font-bold text-gray-800 flex gap-2 justify-center items-center">
          <Sparkle />
          <h1>AI Image Creation</h1>
        </div>
        <p className="text-gray-600 text-sm sm:text-base">
          Create stunning thumbnails for YouTube with AI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button
            variant="default"
            className="px-6 py-3 text-sm sm:text-base bg-blue-600 hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 transition-colors duration-300 text-white"
          >
            Generate Thumbnail from Video Title
          </Button>
          <Button
            variant="outline"
            className="px-6 py-3 text-sm sm:text-base border hover:bg-gradient-to-r hover:from-pink-400 hover:to-yellow-400 hover:text-white transition-colors duration-300"
          >
            Generate Custom Thumbnail Image
          </Button>
        </div>
      </div>
    </div>
  );
}

export default AiFeatures;
