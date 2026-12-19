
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
      <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-white/70 bg-white/35 text-sm text-slate-500 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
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
      {/* Main Image */}
      <div className="group relative aspect-video overflow-hidden rounded-2xl border border-white/70 bg-white/30 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
        {!hasFailed ? (
          <img
            src={activeImage.url}
            alt={activeImage.alt}
            onError={() => markImageAsFailed(activeImage.id)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-white/25 text-sm text-slate-500">
            Image unavailable
          </div>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/65 text-xl text-slate-800 shadow-lg backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              &#8249;
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/65 text-xl text-slate-800 shadow-lg backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              &#8250;
            </button>

            <span className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-slate-950/55 px-3 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-xl">
              {safeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto rounded-xl border border-white/60 bg-white/25 p-2 pb-3 backdrop-blur-xl">
          {images.map((image, index) => {
            const thumbnailFailed = failedImages.includes(image.id);

            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1}: ${image.alt}`}
                aria-pressed={safeIndex === index}
                className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  safeIndex === index
                    ? "border-blue-500 opacity-100 shadow-md shadow-blue-900/10"
                    : "border-white/60 opacity-65 hover:border-blue-300/60 hover:opacity-100"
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
                  <span className="flex h-full items-center justify-center bg-white/50 text-xs text-slate-500">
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
