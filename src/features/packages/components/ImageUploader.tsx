
import { useEffect, useState } from "react";
import Button from "../../../components/ui/Button";

export type PackageImageValue = File | string | null;

interface ImageUploaderProps {
  value: PackageImageValue;
  onChange: (value: PackageImageValue) => void;
  disabled?: boolean;
  error?: string;
}

function isValidImageUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function ImageUploader({
  value,
  onChange,
  disabled = false,
  error,
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    setPreviewError(false);

    if (typeof value === "string" && isValidImageUrl(value)) {
      setPreview(value);
    } else {
      setPreview(null);
    }
  }, [value]);

  const handleUrlChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const url = event.target.value;

    onChange(url.trim() || null);
  };

  const handleRemove = () => {
    onChange(null);
    setPreviewError(false);
  };

  const imageUrl = typeof value === "string" ? value : "";

  const hasValidUrl =
    imageUrl.length > 0 && isValidImageUrl(imageUrl);

  const inputClass =
    "w-full rounded-xl border border-white/75 bg-white/55 px-4 py-3 text-sm text-[#14243D] shadow-sm shadow-[#14243D]/5 outline-none backdrop-blur-xl transition-all duration-200 placeholder:text-[#53616A]/60 hover:border-[#78B5C0] hover:bg-white/75 focus:border-[#367F91] focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-slate-900/55 dark:text-slate-100 dark:shadow-black/10 dark:placeholder:text-slate-400/60 dark:hover:border-[#78B5C0]/60 dark:hover:bg-slate-900/75 dark:focus:border-[#78B5C0] dark:focus:bg-slate-900/85 dark:focus:ring-[#78B5C0]/10";

  return (
    <section className="relative space-y-4 overflow-hidden rounded-3xl border border-white/75 bg-white/50 p-5 shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 dark:border-white/10 dark:bg-slate-900/55 dark:shadow-black/20 dark:hover:bg-slate-900/65 sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />

      <div className="relative z-10">
        <h3 className="text-base font-bold text-[#14243D] dark:text-slate-100">
          Package Image
        </h3>

        <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#53616A] dark:text-slate-400">
          Enter an image URL for your tour package. Use a publicly
          accessible HTTP or HTTPS image address.
        </p>

        <div className="mt-5 max-w-md space-y-2">
          <label
            htmlFor="package-image-url"
            className="block text-xs font-bold uppercase tracking-wider text-[#263F59] dark:text-slate-300"
          >
            Image URL
          </label>

          <input
            id="package-image-url"
            type="url"
            value={imageUrl}
            onChange={handleUrlChange}
            disabled={disabled}
            placeholder="https://example.com/package-image.jpg"
            className={inputClass}
          />

          {imageUrl && !hasValidUrl && (
            <p
              className="rounded-xl border border-rose-300/40 bg-rose-50/70 px-3 py-2 text-xs font-medium text-rose-700 dark:border-rose-400/20 dark:bg-rose-950/30 dark:text-rose-300"
              role="alert"
            >
              Please enter a valid HTTP or HTTPS image URL.
            </p>
          )}
        </div>

        {preview && (
          <div className="mt-5 max-w-md overflow-hidden rounded-2xl border border-white/75 bg-white/50 shadow-lg shadow-[#14243D]/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/55 dark:shadow-black/20">
            {!previewError ? (
              <img
                src={preview}
                alt="Package preview"
                onError={() => setPreviewError(true)}
                className="h-56 w-full object-cover"
              />
            ) : (
              <div className="flex h-40 items-center justify-center bg-rose-50/60 p-4 text-center text-sm leading-relaxed text-rose-700 dark:bg-rose-950/30 dark:text-rose-300">
                Unable to load this image. Check that the URL is publicly
                accessible and points to an image.
              </div>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-white/75 bg-white/45 p-3 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/40">
              <span className="truncate text-xs font-semibold text-[#53616A] dark:text-slate-400">
                Package image preview
              </span>

              <Button
                type="button"
                variant="danger"
                size="sm"
                disabled={disabled}
                onClick={handleRemove}
              >
                Remove
              </Button>
            </div>
          </div>
        )}

        {(error || previewError) && (
          <p
            className="mt-4 rounded-xl border border-rose-300/40 bg-rose-50/70 px-4 py-3 text-sm font-medium text-rose-700 backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-950/30 dark:text-rose-300"
            role="alert"
          >
            {error || "The image could not be loaded."}
          </p>
        )}
      </div>
    </section>
  );
}

export default ImageUploader;
