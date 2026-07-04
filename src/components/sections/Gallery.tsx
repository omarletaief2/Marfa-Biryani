"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionReveal from "@/components/ui/SectionReveal";
import Lightbox from "@/components/ui/Lightbox";
import { getGalleryImagesAsync } from "@/lib/admin-store";
import { staggerContainer, staggerItem } from "@/lib/utils";

export default function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [images, setImages] = useState<{ id: number; src: string; alt: string; span: string }[]>([]);

  useEffect(() => {
    getGalleryImagesAsync().then((imgs) => {
      if (imgs.length > 0) setImages(imgs);
    });
  }, []);

  const openLightbox = (src: string, alt: string) =>
    setLightbox({ src, alt });
  const closeLightbox = () => setLightbox(null);

  return (
    <>
      <SectionReveal
        id="gallery"
        className="py-24 md:py-32 px-6 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 md:mb-20">
            <span className="font-body text-gold tracking-[0.25em] uppercase text-sm">
              Visual Journey
            </span>
            <h2 className="font-heading text-dark text-3xl md:text-5xl mt-4">
              Our Gallery
            </h2>
            <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
          </div>

          <motion.div
            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {images.map((img) => (
              <motion.button
                key={img.id}
                className="relative overflow-hidden break-inside-avoid group w-full cursor-pointer"
                onClick={() => openLightbox(img.src, img.alt)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: img.id * 0.1 }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={img.span === "row-span-2" ? 800 : 400}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </SectionReveal>

      {lightbox && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}
