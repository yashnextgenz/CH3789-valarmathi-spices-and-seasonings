"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image, { ImageProps } from "next/image";

interface WaterWaveImageProps extends Omit<ImageProps, "className"> {
  containerClassName?: string;
  imageClassName?: string;
}

export function WaterWaveImage({
  containerClassName = "",
  imageClassName = "",
  alt,
  ...imageProps
}: WaterWaveImageProps) {
  const rawId = useId();
  const filterId = `water-wave-${rawId.replace(/:/g, "")}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const waveLayerRef = useRef<HTMLDivElement>(null);
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const animState = useRef({
    scale: 0,
    targetScale: 0,
    phase: 0,
    rafId: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const state = animState.current;
    if (!hovered && state.scale < 0.05) return;

    const tick = () => {
      state.scale += (state.targetScale - state.scale) * 0.14;
      state.phase += 0.045;

      if (dispRef.current) {
        dispRef.current.setAttribute("scale", state.scale.toFixed(2));
      }
      if (turbRef.current) {
        const bfX = (0.02 + Math.sin(state.phase) * 0.005).toFixed(4);
        const bfY = (0.032 + Math.cos(state.phase * 0.9) * 0.006).toFixed(4);
        turbRef.current.setAttribute("baseFrequency", `${bfX} ${bfY}`);
      }

      if (hovered || state.scale > 0.08) {
        state.rafId = requestAnimationFrame(tick);
      } else if (dispRef.current) {
        dispRef.current.setAttribute("scale", "0");
      }
    };

    state.rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(state.rafId);
  }, [hovered, reducedMotion]);

  const updateCursorMask = (clientX: number, clientY: number) => {
    if (!containerRef.current || !waveLayerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const mask = `radial-gradient(circle 125px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 38%, rgba(0,0,0,0) 75%)`;
    waveLayerRef.current.style.maskImage = mask;
    waveLayerRef.current.style.webkitMaskImage = mask;

    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle 115px at ${x}px ${y}px, rgba(248,248,244,0.22), rgba(232, 147, 92,0.08) 45%, transparent 72%)`;
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    animState.current.targetScale = 22;
    updateCursorMask(e.clientX, e.clientY);
    setHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    animState.current.targetScale = 24;
    updateCursorMask(e.clientX, e.clientY);
  };

  const handleMouseLeave = () => {
    animState.current.targetScale = 0;
    setHovered(false);
    if (sheenRef.current) {
      sheenRef.current.style.background = "transparent";
    }
  };

  return (
    <div
      ref={containerRef}
      data-cursor="image"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${containerClassName}`}
    >
      {!reducedMotion && (
        <svg
          width="0"
          height="0"
          className="pointer-events-none absolute h-0 w-0"
          aria-hidden="true"
        >
          <defs>
            <filter id={filterId} x="-8%" y="-8%" width="116%" height="116%">
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0.02 0.032"
                numOctaves="2"
                seed="2"
                result="noise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Base Crisp Undistorted Image */}
      <div className="relative h-full w-full">
        <Image alt={alt} className={imageClassName} {...imageProps} />
      </div>

      {/* Localized Water-Wave Layer Clipped to Cursor Radius */}
      {!reducedMotion && (
        <div
          ref={waveLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: hovered ? 1 : 0,
            filter: hovered ? `url(#${filterId})` : "none",
          }}
        >
          <Image alt="" className={imageClassName} {...imageProps} />
        </div>
      )}

      {/* Subtle localized water light reflection */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{ opacity: hovered && !reducedMotion ? 1 : 0 }}
      />
    </div>
  );
}
