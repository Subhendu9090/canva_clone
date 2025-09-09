"use client";
import { getUSerDesignById } from "@/services/design-service";
import { useEditorPage } from "@/store";
import { useSession } from "next-auth/react";
import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useRef } from "react";
import { Canvas } from "fabric";

function CanvasComponent() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fabricCanvasRef = useRef<Canvas | null>(null);

  const { setCanvas ,setName} = useEditorPage();
  const params = useParams();
  const { data } = useSession();

  const getDesignById = useCallback(async () => {
    if (!params?.slug || !data?.accessToken) return;

    try {
      const res = await getUSerDesignById(
        String(params.slug),
        data.accessToken
      );

      if (res?.data) {
        setName(res?.data?.name)
      }

      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.dispose();
      }

      if (canvasRef.current) {
        canvasRef.current.width = res.data.width ?? 800;
        canvasRef.current.height = res.data.height ?? 600;
      }

      const canvas = new Canvas(canvasRef.current!, {
        preserveObjectStacking: true,
        isDrawingMode: false,
        renderOnAddRemove: true,
      });

      canvas.backgroundColor = "#ffffff";
      canvas.requestRenderAll();

      setCanvas(canvas);
      fabricCanvasRef.current = canvas;

      if (res.data.canvasData) {
        canvas.loadFromJSON(res.data.canvasData, () => {
          canvas.renderAll();
        });
      } else {
        // const text = new Text("New Design", {
        //   left: 50,
        //   top: 50,
        //   fontSize: 30,
        //   fill: "black",
        // });
        // canvas.add(text);
      }
    } catch (error) {
      console.error("Error in fetching existing Design", error);
    }
  }, [params?.slug, data?.accessToken, setCanvas]);

  useEffect(() => {
    getDesignById();
  }, [getDesignById]);

  return (
    <div>
      <canvas ref={canvasRef} />
    </div>
  );
}

export default CanvasComponent;
