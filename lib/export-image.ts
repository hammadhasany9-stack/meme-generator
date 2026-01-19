// lib/export-image.ts
export const downloadCanvasAsImage = (canvas: any) => {
    if (!canvas) return;
    
    // This clears any selection boxes so they don't appear in the photo
    canvas.discardActiveObject().renderAll();
  
    const dataURL = canvas.toDataURL({
      format: 'png',
      quality: 1,
      multiplier: 2, // This makes the image high resolution
    });
  
    const link = document.createElement('a');
    link.download = 'pink-forge-meme.png';
    link.href = dataURL;
    link.click();
  };