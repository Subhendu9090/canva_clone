"use client";
import { Button } from "@/components/ui/button";
import { generateImageFromAi } from "@/services/upload-services";
import { useEditorPage } from "@/store";
import { FabricImage } from "fabric";
import { Loader, Sparkles, Wand2 } from "lucide-react";
import { useSession } from "next-auth/react";
import React, { useState } from "react";

function Ai() {
  const { data } = useSession();
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handelGenerateImage = async () => {
    setIsLoading(true);
    setUploadSuccess(false);
    setGeneratedContent(null);
    try {
      const res = await generateImageFromAi(
        prompt,
        data?.accessToken as string
      );
      if (res && res?.data?.url) {
        setGeneratedContent(res?.data?.url);
      }
      console.log("Res", res);
    } catch (error) {
      console.error("Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handelPromptChange = (e: any) => {
    setPrompt(e.target.value);
  };

  const { canvas } = useEditorPage();

  const addImageToCanvas = async (src: string) => {
    if (!canvas) return;

    try {
      // Create image from URL/src
      const imgObj = await FabricImage.fromURL(src);

      // Optional: Set some default properties
      imgObj.set({
        left: 50,
        top: 50,
        scaleX: 0.5,
        scaleY: 0.5,
      });

      // Add image to canvas
      canvas.add(imgObj);

      // Make the image the active object
      canvas.setActiveObject(imgObj);

      // Render the canvas
      canvas.renderAll();

      return imgObj;
    } catch (error) {
      console.error("Error adding image to canvas:", error);
      throw error;
    }
  };
  const AddAiImageToCanvas = () => {
    if (!canvas && !generatedContent) {
      return;
    }
    addImageToCanvas(generatedContent)
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-2 mb-2">
          <Wand2 className="h-5 w-5 text-purple-500 " />
          <h3 className=" text-lg font-semibold">AI Image Generator</h3>
        </div>
        <div className="space-y-2">
          <textarea
            rows={3}
            placeholder="e.g., A cute dog Image .."
            disabled={isLoading}
            value={prompt}
            onChange={handelPromptChange}
            className="w-full border-gray-200 outline-gray-100 p-4"
          />
          <Button
            onClick={handelGenerateImage}
            disabled={!prompt.trim() || isLoading}
            className="w-full"
            size={"lg"}
          >
            {isLoading ? (
              <Loader />
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Generate Image
              </>
            )}
          </Button>
        </div>
      </div>
      {isLoading && (
        <div className="border rounded-md flex-col flex p-6 items-center justify-center">
          <Loader className="w-8 h-8 animate-spin text-purple-500 mb-3" />
          <p className=" text-sm text-gray-600 text-center">
            Creating Your Image ...
          </p>
        </div>
      )}
      {generatedContent && !isLoading && (
        <div className="space-y-2">
          <div className=" border rounded-md overflow-hidden">
            <img
              src={generatedContent}
              alt="Image"
              className=" w-full h-auto"
            />
          </div>
          <div>
            <Button onClick={AddAiImageToCanvas} className="flex-1">
              Add to canvas
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Ai;
