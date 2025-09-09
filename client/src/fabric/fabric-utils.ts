export const initializeFabric = async (canvasE1:any, containerE1:any) => {
  try {
    const {Canvas,PencilBrush} = await import("fabric");
    const canvas = new Canvas(canvasE1,{
      preserveObjectStacking:true,
      isDrawingMode:false,
      renderOnAddRemove:true
    })

    // drawing init
    const brush = new PencilBrush(canvas);
    brush.color="#000000"
    brush.width=5;

    canvas.freeDrawingBrush=brush;

    return canvas
  } catch (error) {
    console.log("Failed To load Fabric", error);
  }
};

export const centerCanvas = (canvas: any) => {
  if (!canvas) {
    return;
  }
};
