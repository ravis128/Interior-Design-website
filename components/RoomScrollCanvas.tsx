"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface RoomScrollCanvasProps {
  folderPath: string; // e.g. "/images/living-room"
  frameCount?: number; // default 200
}

export default function RoomScrollCanvas({ folderPath, frameCount = 200 }: RoomScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  // Track scroll within the local container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Load images on mount
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(3, "0");
      img.src = `${folderPath}/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        // If it's the first image, draw it immediately
        if (i === 1 && canvasRef.current) {
          const ctx = canvasRef.current.getContext("2d");
          if (ctx) renderImage(img, ctx, canvasRef.current);
        }
      };
      
      loadedImages.push(img);
    }
    
    setImages(loadedImages);
  }, [folderPath, frameCount]);

  const renderImage = (img: HTMLImageElement, ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const { width, height } = canvas;
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    
    let drawWidth, drawHeight, offsetX, offsetY;

    if (imgRatio > canvasRatio) {
      drawHeight = height;
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
      offsetY = 0;
    } else {
      drawWidth = width;
      drawHeight = width / imgRatio;
      offsetX = 0;
      offsetY = (height - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Keep canvas sized to window
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      
      // Re-draw current image
      const progress = scrollYProgress.get();
      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(progress * frameCount)
      );
      
      const ctx = canvasRef.current.getContext("2d");
      const img = images[frameIndex];
      if (ctx && img && img.complete) {
        renderImage(img, ctx, canvasRef.current);
      }
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameCount, scrollYProgress]);

  // Listen to scroll changes and update canvas
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!canvasRef.current || images.length === 0) return;
    
    const frameIndex = Math.min(
      frameCount - 1,
      Math.floor(latest * frameCount)
    );
    
    const ctx = canvasRef.current.getContext("2d");
    const img = images[frameIndex];
    if (ctx && img && img.complete) {
      // Need `requestAnimationFrame` for super smooth rendering? 
      // `useMotionValueEvent` gives pretty fast updates.
      window.requestAnimationFrame(() => {
         renderImage(img, ctx, canvasRef.current!);
      });
    }
  });

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
      </div>
    </div>
  );
}
