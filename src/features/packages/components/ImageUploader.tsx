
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
    "w-full rounded-xl border border-white/70 bg-white/40 px-4 py-3 text-sm text-slate-800 shadow-sm outline-none backdrop-blur-xl transition-all duration-200 placeholder:text-slate-400 hover:border-blue-300/70 hover:bg-white/55 focus:border-blue-400 focus:bg-white/65 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div className="relative space-y-4 overflow-hidden rounded-2xl border border-white/70 bg-white/35 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl sm:p-6">
      <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative z-10">
        <h3 className="text-sm font-semibold text-slate-900">
          Package Image
        </h3>

        <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500">
          Enter an image URL for your tour package. Use a publicly
          accessible HTTP or HTTPS image address.
        </p>

        <div className="mt-4 max-w-md space-y-2">
          <label
            htmlFor="package-image-url"
            className="block text-xs font-bold uppercase tracking-wider text-slate-600"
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
              className="rounded-lg border border-red-300/40 bg-red-50/60 px-3 py-2 text-xs text-red-600"
              role="alert"
            >
              Please enter a valid HTTP or HTTPS image URL.
            </p>
          )}
        </div>

        {preview && (
          <div className="mt-5 max-w-md overflow-hidden rounded-2xl border border-white/70 bg-white/35 shadow-md shadow-slate-900/5 backdrop-blur-xl">
            {!previewError ? (
              <img
                src={preview}
                alt="Package preview"
                onError={() => setPreviewError(true)}
                className="h-56 w-full object-cover"
              />
            ) : (
              <div className="flex h-40 items-center justify-center bg-red-50/40 p-4 text-center text-sm leading-relaxed text-red-600">
                Unable to load this image. Check that the URL is publicly
                accessible and points to an image.
              </div>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-white/60 bg-white/25 p-3">
              <span className="truncate text-xs font-medium text-slate-500">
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
            className="mt-3 rounded-xl border border-red-300/40 bg-red-50/60 px-3 py-2 text-sm text-red-600"
            role="alert"
          >
            {error || "The image could not be loaded."}
          </p>
        )}
      </div>
    </div>
  );
}

export default ImageUploader;
