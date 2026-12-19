
import { useState } from "react";

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  title?: string;
}

function ImageGallery({
  images,
  title = "Tour package photos",
}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);

  if (images.length === 0) {
    return (
      <div className="flex aspect-video w-full items-center justify-center rounded-3xl border border-white/75 bg-white/50 text-sm font-medium text-[#53616A] shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/65 dark:text-slate-400 dark:shadow-black/20">
        No package images available
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, images.length - 1);
  const activeImage = images[safeIndex];
  const hasFailed = failedImages.includes(activeImage.id);

  const markImageAsFailed = (imageId: string) => {
    setFailedImages((current) =>
      current.includes(imageId) ? current : [...current, imageId]
    );
  };

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section className="w-full" aria-label={title}>
      {/* Main image */}
      <div className="group relative aspect-video overflow-hidden rounded-3xl border border-white/75 bg-white/40 shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20">
        {!hasFailed ? (
          <img
            src={activeImage.url}
            alt={activeImage.alt}
            onError={() => markImageAsFailed(activeImage.id)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-white/40 text-sm font-medium text-[#53616A] dark:bg-slate-800/80 dark:text-slate-400">
            Image unavailable
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 border border-white/10" />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/75 bg-white/65 text-2xl text-[#14243D] shadow-lg shadow-[#14243D]/10 backdrop-blur-2xl transition-all duration-200 hover:scale-105 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] dark:border-white/20 dark:bg-slate-900/75 dark:text-slate-100 dark:shadow-black/30 dark:hover:border-white/30 dark:hover:bg-slate-800/95"
            >
              &#8249;
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/75 bg-white/65 text-2xl text-[#14243D] shadow-lg shadow-[#14243D]/10 backdrop-blur-2xl transition-all duration-200 hover:scale-105 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] dark:border-white/20 dark:bg-slate-900/75 dark:text-slate-100 dark:shadow-black/30 dark:hover:border-white/30 dark:hover:bg-slate-800/95"
            >
              &#8250;
            </button>

            <span className="absolute bottom-4 right-4 rounded-full border border-white/30 bg-[#14243D]/65 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-2xl">
              {safeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto rounded-2xl border border-white/70 bg-white/40 p-3 pb-4 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/55 dark:shadow-black/20">
          {images.map((image, index) => {
            const thumbnailFailed = failedImages.includes(image.id);

            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1}: ${image.alt}`}
                aria-pressed={safeIndex === index}
                className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] ${
                  safeIndex === index
                    ? "border-[#367F91] opacity-100 shadow-md shadow-[#367F91]/15 dark:border-[#78B5C0] dark:shadow-[#367F91]/20"
                    : "border-white/70 opacity-70 hover:border-[#78B5C0] hover:opacity-100 dark:border-white/15 dark:hover:border-[#78B5C0]/60"
                }`}
              >
                {!thumbnailFailed ? (
                  <img
                    src={image.url}
                    alt=""
                    onError={() => markImageAsFailed(image.id)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="flex h-full items-center justify-center bg-white/60 text-xs text-[#53616A] dark:bg-slate-800 dark:text-slate-400">
                    Unavailable
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ImageGallery;
