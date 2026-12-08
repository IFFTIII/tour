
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
      <div className="flex [aspect-16/9] w-full items-center justify-center rounded-2xl bg-slate-100 text-sm text-slate-500">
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
      <div className="group relative [aspect-16/9] overflow-hidden rounded-2xl bg-slate-100">
        {!hasFailed ? (
          <img
            src={activeImage.url}
            alt={activeImage.alt}
            onError={() => markImageAsFailed(activeImage.id)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">
            Image unavailable
          </div>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-800 shadow transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              &#8249;
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-slate-800 shadow transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              &#8250;
            </button>

            <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-medium text-white">
              {safeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
          {images.map((image, index) => {
            const thumbnailFailed = failedImages.includes(image.id);

            return (
              <button
                key={image.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show image ${index + 1}: ${image.alt}`}
                aria-pressed={safeIndex === index}
                className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  safeIndex === index
                    ? "border-blue-600"
                    : "border-transparent opacity-70 hover:opacity-100"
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
                  <span className="flex h-full items-center justify-center bg-slate-100 text-xs text-slate-500">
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
