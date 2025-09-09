"use client";
import React, { useEffect, useState } from "react";
import Header from "./header";
import Sidebar from "./sidebar";
import { useParams, useRouter } from "next/navigation";
import { useEditorPage } from "@/store";
import CanvasComponent from "./canvas";

function MainEditor() {
  const params = useParams();
  const router = useRouter();
  const designId = params?.slug;

  const [loading, setLoading] = useState(!!designId);
  const [loadAttempted, setLoadAttempted] = useState(false);
  const [error, setError] = useState(null);
  const { canvas, setDesignId, resetStore } = useEditorPage();

  useEffect(() => {
    resetStore();
    if (designId) {
      setDesignId(String(designId));
    }
    setLoadAttempted;

    return () => {
      resetStore();
    };
  }, []);

  useEffect(() => {
    setLoadAttempted(false);
    setError(null);
  }, [designId]);

  useEffect(() => {
    if (loading && !canvas && designId) {
      const timer = setTimeout(() => {
        if (loading) {
          console.log("Canvas Init Time out");
          setLoading(false);
        }
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [loading, canvas, designId]);

  useEffect(() => {
    console.log("Canvas is now Available");
  }, [canvas]);

  //load the design

  return (
    <div className=" flex flex-col h-screen overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <main className=" flex overflow-hidden  items-center justify-center flex-1 bg-[#f0f0f0]">
            <CanvasComponent />
          </main>
        </div>
      </div>
    </div>
  );
}

export default MainEditor;
