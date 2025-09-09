// Elements.tsx
"use client";
import React, { useEffect, useRef } from "react";
import { useEditorPage } from "@/store";
import {
  Rect,
  Circle,
  Triangle,
  Textbox,
  Canvas,
  Ellipse,
  Polygon,
  Line,
  Group,
} from "fabric";

export interface ShapeConfig {
  type: string;
  label: string;
  render: () => any;
}

interface ShapePreviewProps {
  render: () => any;
  size?: number;
}

const ShapePreview: React.FC<ShapePreviewProps> = ({ render, size = 70 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = new Canvas(canvasRef.current!, {
      selection: false,
    });

    canvas.setWidth(size);
    canvas.setHeight(size);
    canvas.backgroundColor = "#fff";

    const shape = render();

    shape.set({
      left: size / 2,
      top: size / 2,
      originX: "center",
      originY: "center",
      selectable: false,
      evented: false,
    });

    canvas.add(shape);
    canvas.renderAll();

    return () => {
      canvas.dispose();
    };
  }, [render, size]);

  return (
    <canvas
      ref={canvasRef}
      className="border border-gray-300 rounded shadow-sm"
    />
  );
};

function Elements() {
  const shapes: ShapeConfig[] = [
    // Rectangle
    {
      type: "rectangle",
      label: "Rectangle",
      render: () =>
        new Rect({
          width: 60,
          height: 40,
          fill: "#000000",
        }),
    },

    // Square
    {
      type: "square",
      label: "Square",
      render: () =>
        new Rect({
          width: 50,
          height: 50,
          fill: "#000000",
        }),
    },

    // Circle
    {
      type: "circle",
      label: "Circle",
      render: () =>
        new Circle({
          radius: 25,
          fill: "#000000",
        }),
    },

    // Ellipse
    {
      type: "ellipse",
      label: "Ellipse",
      render: () =>
        new Ellipse({
          rx: 30,
          ry: 20,
          fill: "#000000",
        }),
    },

    // Triangle
    {
      type: "triangle",
      label: "Triangle",
      render: () =>
        new Triangle({
          width: 50,
          height: 50,
          fill: "#000000",
        }),
    },

    // Pentagon
    {
      type: "pentagon",
      label: "Pentagon",
      render: () =>
        new Polygon(
          [
            { x: 0, y: -25 },
            { x: 23, y: -8 },
            { x: 15, y: 20 },
            { x: -15, y: 20 },
            { x: -23, y: -8 },
          ],
          { fill: "#000000" }
        ),
    },

    // Hexagon
    {
      type: "hexagon",
      label: "Hexagon",
      render: () =>
        new Polygon(
          [
            { x: 0, y: -25 },
            { x: 22, y: -12 },
            { x: 22, y: 12 },
            { x: 0, y: 25 },
            { x: -22, y: 12 },
            { x: -22, y: -12 },
          ],
          { fill: "#000000" }
        ),
    },

    // Octagon
    {
      type: "octagon",
      label: "Octagon",
      render: () => {
        const size = 25;
        const points: { x: number; y: number }[] = [];
        const step = (2 * Math.PI) / 8;
        for (let i = 0; i < 8; i++) {
          points.push({
            x: size * Math.cos(i * step),
            y: size * Math.sin(i * step),
          });
        }
        return new Polygon(points, { fill: "#000000" });
      },
    },

    // Star (5-point)
    {
      type: "star",
      label: "Star",
      render: () => {
        const points: { x: number; y: number }[] = [];
        const spikes = 5;
        const outerRadius = 25;
        const innerRadius = 10;
        let rot = (Math.PI / 2) * 3;
        let step = Math.PI / spikes;

        for (let i = 0; i < spikes; i++) {
          let x = Math.cos(rot) * outerRadius;
          let y = Math.sin(rot) * outerRadius;
          points.push({ x, y });
          rot += step;

          x = Math.cos(rot) * innerRadius;
          y = Math.sin(rot) * innerRadius;
          points.push({ x, y });
          rot += step;
        }
        return new Polygon(points, { fill: "#000000" });
      },
    },

    // Arrow →
    {
      type: "arrow",
      label: "Arrow",
      render: () =>
        new Polygon(
          [
            { x: -20, y: -5 },
            { x: 10, y: -5 },
            { x: 10, y: -15 },
            { x: 25, y: 0 },
            { x: 10, y: 15 },
            { x: 10, y: 5 },
            { x: -20, y: 5 },
          ],
          { fill: "#000000" }
        ),
    },

    // Double Arrow ↔
    {
      type: "double-arrow",
      label: "Double Arrow",
      render: () =>
        new Polygon(
          [
            { x: -30, y: 0 }, // left tip
            { x: -20, y: -10 }, // left upper corner
            { x: -20, y: -5 },
            { x: 20, y: -5 },
            { x: 20, y: -10 }, // right upper corner
            { x: 30, y: 0 }, // right tip
            { x: 20, y: 10 }, // right lower corner
            { x: 20, y: 5 },
            { x: -20, y: 5 },
            { x: -20, y: 10 }, // left lower corner
          ],
          { fill: "#000000" }
        ),
    },

    // Line
    {
      type: "line",
      label: "Line",
      render: () =>
        new Line([0, 0, 50, 0], {
          stroke: "#000000",
          strokeWidth: 2,
        }),
    },
    {
      type: "cross",
      label: "Cross",
      render: () => {
        const line1 = new Line([-10, 0, 10, 0], {
          stroke: "#000000",
          strokeWidth: 4,
          selectable: false,
          evented: false,
        });

        const line2 = new Line([0, -10, 0, 10], {
          stroke: "#000000",
          strokeWidth: 4,
          selectable: false,
          evented: false,
        });

        return new Group([line1, line2], {
          left: 0,
          top: 0,
        });
      },
    },
    // Text
    {
      type: "text",
      label: "Text",
      render: () =>
        new Textbox("T", {
          fontSize: 20,
          fill: "#000",
          textAlign: "center",
          width: 30,
        }),
    },
  ];

  const { canvas } = useEditorPage();

  const handleAddShape = (renderFn: () => any) => {
    if (!canvas) return;
    const shape = renderFn();

    shape.set({
      left: 100,
      top: 100,
      originX: "left",
      originY: "top",
    });

    canvas.add(shape);
    canvas.setActiveObject(shape);
    canvas.renderAll();
  };

  return (
    <div className="p-4 grid grid-cols-3 gap-4">
      {shapes.map((s) => (
        <div
          key={s.type}
          onClick={() => handleAddShape(s.render)}
          className="cursor-pointer flex items-center justify-center"
          title={s.label}
        >
          <ShapePreview render={s.render} size={70} />
        </div>
      ))}
    </div>
  );
}

export default Elements;
