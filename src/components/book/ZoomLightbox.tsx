"use client";

import { useState } from "react";
import Image from "next/image";

export function ZoomLightbox({ src, alt }: { src: string; alt: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full cursor-zoom-in overflow-hidden border border-[#2c241d]/20 bg-white shadow-lg"
      >
        <div className="relative aspect-[16/10] w-full">
          <Image src={src} alt={alt} fill className="object-contain" />
        </div>
        <span className="absolute bottom-3 right-3 bg-[#181512]/85 px-3 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
          Inspecter le trait
        </span>
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-[#181512]/95 p-6"
        >
          <div className="relative h-[90vh] w-[92vw]">
            <Image src={src} alt={alt} fill className="object-contain" />
          </div>
        </div>
      )}
    </>
  );
}