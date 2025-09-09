"use client";
import { Button } from "@/components/ui/button";
import React from "react";
import { Type as TextIcon } from "lucide-react";
import { useEditorPage } from "@/store";
import { Textbox } from "fabric";

interface TextConfig {
  type: string;
  label: string;
  style: any;
  text: string;
}

const textOptions: TextConfig[] = [
  {
    type: "heading",
    label: "Add Heading",
    text: "Heading",
    style: {
      fontSize: 36,
      fontWeight: "bold",
      fill: "#000000",
      fontFamily: "Arial",
      width: 400,
    },
  },
  {
    type: "subheading",
    label: "Add Subheading",
    text: "Subheading",
    style: {
      fontSize: 24,
      fill: "#444444",
      fontFamily: "Arial",
      width: 350,
    },
  },
  {
    type: "body",
    label: "Add Body Text",
    text: "Body text...",
    style: {
      fontSize: 16,
      fill: "#333333",
      fontFamily: "Arial",
      width: 300,
    },
  },
  {
    type: "footer",
    label: "Add Footer text",
    text: "Footer text...",
    style: {
      fontSize: 14,
      fill: "#333333",
      fontFamily: "Arial",
      width: 300,
    },
  },
];

function Text() {
  const { canvas } = useEditorPage();

  const handleAddText = (config: TextConfig) => {
    if (!canvas) return;
    const textBox = new Textbox(config.text, {
      left: 100,
      top: 100,
      ...config.style,
    });
    canvas.add(textBox);
    canvas.setActiveObject(textBox);
    canvas.renderAll();
  };

  return (
    <div className="space-y-2">
      {/* Default text button */}
      <Button
        className="w-full bg-gradient-to-r from-purple-700 to-purple-950"
        onClick={() =>
          handleAddText({
            type: "default",
            label: "Add a Text Box",
            text: "Text",
            style: { fontSize: 20, fill: "#000", fontFamily: "Arial", width: 200 },
          })
        }
      >
        <TextIcon className="mr-2" />
        <span>Add a Text Box</span>
      </Button>

      {/* Text style options */}
      {textOptions.map((config) => (
        <Button
          key={config.type}
          variant="secondary"
          className="w-full flex items-center justify-start"
          onClick={() => handleAddText(config)}
        >
          <TextIcon
            className="mr-2"
            style={{ fontSize: config.style.fontSize }}
          />
          <span style={{ fontSize: config.style.fontSize * 0.7 }}>
            {config.label}
          </span>
        </Button>
      ))}
    </div>
  );
}

export default Text;
