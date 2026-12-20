"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { ProjectImageData } from "@/data/portfolio";
import type { PortfolioLocaleContent } from "@/data/portfolio";

export function ProjectImageCarousel({
  copy,
  images,
  projectName,
}: {
  copy: PortfolioLocaleContent["copy"]["projectCarousel"];
  images: ProjectImageData[];
  projectName: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isEnlarged, setIsEnlarged] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [imageOffset, setImageOffset] = useState({ x: 0, y: 0 });
  const expandButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const expandedImageRef = useRef<HTMLImageElement>(null);
  const wasEnlargedRef = useRef(false);
  const dragStartRef = useRef<{
    pointerId: number;
    pointerX: number;
    pointerY: number;
    offsetX: number;
    offsetY: number;
    maxOffsetX: number;
    maxOffsetY: number;
  } | null>(null);
  const didDragRef = useRef(false);
  const activeImage = images[activeIndex];
  const zoomScale = 1.7;

  useEffect(() => {
    if (!isEnlarged) {
      if (wasEnlargedRef.current) {
        wasEnlargedRef.current = false;
        expandButtonRef.current?.focus();
      }

      return;
    }

    wasEnlargedRef.current = true;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsZoomed(false);
        setIsEnlarged(false);
        setIsDragging(false);
        setImageOffset({ x: 0, y: 0 });
        dragStartRef.current = null;
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isEnlarged]);

  function showPreviousImage() {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  }

  function showNextImage() {
    setActiveIndex((index) => (index + 1) % images.length);
  }

  function startDragging(event: PointerEvent<HTMLButtonElement>) {
    const image = expandedImageRef.current;
    if (!isZoomed || event.button !== 0 || !image?.naturalWidth || !image.naturalHeight) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const fitScale = Math.min(
      bounds.width / image.naturalWidth,
      bounds.height / image.naturalHeight,
    );

    dragStartRef.current = {
      pointerId: event.pointerId,
      pointerX: event.clientX,
      pointerY: event.clientY,
      offsetX: imageOffset.x,
      offsetY: imageOffset.y,
      maxOffsetX: (image.naturalWidth * fitScale * (zoomScale - 1)) / 2,
      maxOffsetY: (image.naturalHeight * fitScale * (zoomScale - 1)) / 2,
    };
    didDragRef.current = false;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  }

  function dragImage(event: PointerEvent<HTMLButtonElement>) {
    const dragStart = dragStartRef.current;
    if (!dragStart || dragStart.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - dragStart.pointerX;
    const deltaY = event.clientY - dragStart.pointerY;
    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
      didDragRef.current = true;
    }

    setImageOffset({
      x: Math.max(
        -dragStart.maxOffsetX,
        Math.min(dragStart.maxOffsetX, dragStart.offsetX + deltaX),
      ),
      y: Math.max(
        -dragStart.maxOffsetY,
        Math.min(dragStart.maxOffsetY, dragStart.offsetY + deltaY),
      ),
    });
  }

  function stopDragging(event: PointerEvent<HTMLButtonElement>) {
    if (dragStartRef.current?.pointerId !== event.pointerId) {
      return;
    }

    dragStartRef.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div
      aria-label={`${copy.screenshotsPrefix}${projectName}`}
      aria-roledescription="carrusel"
      className="relative aspect-[1.15/1] w-full overflow-hidden rounded-[26px] border border-white/10 bg-[#0F0E17]"
      role="region"
    >
      <button
        aria-label={`${copy.enlargePrefix}${activeImage.alt}`}
        className="absolute inset-0 z-0 cursor-zoom-in"
        onClick={() => {
          setIsZoomed(false);
          setIsEnlarged(true);
        }}
        ref={expandButtonRef}
        type="button"
      >
        <Image
          alt={activeImage.alt}
          className={
            activeImage.fit === "contain"
              ? "object-contain object-center"
              : "object-cover object-center"
          }
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          src={activeImage.src}
        />
      </button>

      <button
        aria-label={copy.previous}
        className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
        onClick={showPreviousImage}
        type="button"
      >
        <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
          <path
            d="m15 18-6-6 6-6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      </button>

      <button
        aria-label={copy.next}
        className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
        onClick={showNextImage}
        type="button"
      >
        <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
          <path
            d="m9 18 6-6-6-6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </svg>
      </button>

      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {images.map((image, index) => (
          <button
            aria-label={`${copy.showImagePrefix}${index + 1}`}
            aria-pressed={activeIndex === index}
            className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE] ${
              activeIndex === index
                ? "w-6 bg-[#5A45C7]"
                : "w-2.5 bg-white/70 hover:bg-white"
            }`}
            key={image.src}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>

      {isEnlarged && (
        <div
          aria-label={copy.enlargedView}
          aria-modal="true"
          className="fixed inset-0 z-10000 flex items-center justify-center bg-black/90 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsZoomed(false);
              setIsEnlarged(false);
              setIsDragging(false);
              setImageOffset({ x: 0, y: 0 });
              dragStartRef.current = null;
            }
          }}
          role="dialog"
        >
          <div className="relative h-[90vh] w-full max-w-6xl overflow-hidden">
            <button
              aria-label={isZoomed ? copy.zoomOut : copy.zoomIn}
              className={`absolute inset-0 touch-none ${
                isZoomed ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
              }`}
              onClick={() => {
                if (isZoomed && didDragRef.current) {
                  didDragRef.current = false;
                  return;
                }
                didDragRef.current = false;
                if (isZoomed) {
                  setImageOffset({ x: 0, y: 0 });
                }
                setIsZoomed(!isZoomed);
              }}
              onPointerCancel={stopDragging}
              onPointerDown={startDragging}
              onPointerMove={dragImage}
              onPointerUp={stopDragging}
              type="button"
            >
              <Image
                alt={activeImage.alt}
                className="object-contain"
                fill
                sizes="100vw"
                src={activeImage.src}
                ref={expandedImageRef}
                style={{
                  transform: `translate3d(${imageOffset.x}px, ${imageOffset.y}px, 0) scale(${
                    isZoomed ? zoomScale : 1
                  })`,
                  transition: isDragging ? "none" : "transform 300ms ease",
                }}
              />
            </button>
            <button
              aria-label={copy.close}
              className="absolute right-0 top-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#4935A8] text-white transition-all duration-200 hover:scale-105 hover:brightness-105 hover:bg-[#5845AA] hover:shadow-[0_6px_16px_rgba(90,69,199,0.28),0_0_8px_rgba(90,69,199,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
              onClick={() => {
                setIsZoomed(false);
                setIsEnlarged(false);
                setIsDragging(false);
                setImageOffset({ x: 0, y: 0 });
                dragStartRef.current = null;
              }}
              ref={closeButtonRef}
              type="button"
            >
              <svg aria-hidden="true" className="h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path
                  d="m18 6-12 12M6 6l12 12"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
