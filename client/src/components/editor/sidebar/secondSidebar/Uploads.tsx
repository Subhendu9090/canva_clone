import { Button } from "@/components/ui/button";
import { getAllImages, uploadFile } from "@/services/upload-services";
import { useEditorPage } from "@/store";
import { Loader, Upload, X } from "lucide-react";
import { useSession } from "next-auth/react";
import React, { useCallback, useEffect, useState } from "react";
import fabric, { FabricImage, Image } from "fabric";

interface UploadedImage {
  id?: string;
  url: string;
}

function Uploads() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // Cancel selection
  const handleCancel = () => {
    setSelectedFile(null);
    setPreview(null);
  };
  const { data } = useSession();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<UploadedImage[]>([]);

  const handleUpload = async () => {
    if (selectedFile) {
      console.log("Uploading:", selectedFile.name);
      const formData = new FormData();
      formData.append("file", selectedFile);
      setLoading(true);
      try {
        const res = await uploadFile(formData, data?.accessToken as string);
        console.log("Res", res);
        setImages((prev) => [...images, res.data]);
      } catch (error) {
        console.log("Error", error);
      } finally {
        setLoading(false);
        setSelectedFile(null);
      }
    }
  };

  const getAllUploads = useCallback(async () => {
    try {
      const res = await getAllImages(data?.accessToken as string);
      setImages(res.data);
    } catch (error) {
      console.log("Error", error);
    }
  }, [data]);

  useEffect(() => {
    getAllUploads();
  }, [data]);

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

  return (
    <div className="w-full h-full bg-gray-50 border-r border-gray-200 flex flex-col p-4">
      {preview ? (
        <div className="relative mb-4">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-40 object-cover rounded-xl border"
          />
          <button
            onClick={handleCancel}
            className="absolute top-2 right-2 bg-white rounded-full p-1 shadow hover:bg-gray-100"
          >
            <X className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      ) : (
        // Upload Section
        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center h-36 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-gray-400 hover:bg-gray-100 transition mb-2"
        >
          <Upload className="h-8 w-8 text-gray-500 mb-2" />
          <span className="text-sm text-gray-600">Click to upload</span>
          <span className="text-xs text-gray-400">PNG, JPG, SVG</span>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      )}

      {/* Action Buttons */}
      {selectedFile && (
        <div className="flex gap-2">
          <Button variant="outline" className="w-1/2" onClick={handleCancel}>
            Cancel
          </Button>
          <Button className="w-1/2" onClick={handleUpload}>
            {loading ? <Loader /> : "Upload"}
          </Button>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-4">
        {images?.map((image, i) => (
          <div
            key={i}
            onClick={() => addImageToCanvas(image.url)}
            className="relative h-42 w-30"
          >
            <img
              src={image?.url}
              alt="Preview"
              className=" object-cover rounded-xl border"
            />
            <button
              onClick={handleCancel}
              className="absolute top-2 right-2 bg-white rounded-full p-1 shadow hover:bg-gray-100"
            >
              <X className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Uploads;
