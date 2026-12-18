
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

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          Package Image
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          Enter an image URL for your tour package. Use a publicly
          accessible HTTP or HTTPS image address.
        </p>
      </div>

      <div className="max-w-md space-y-2">
        <label
          htmlFor="package-image-url"
          className="block text-sm font-medium text-slate-700"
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
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100"
        />

        {imageUrl && !hasValidUrl && (
          <p className="text-xs text-red-600" role="alert">
            Please enter a valid HTTP or HTTPS image URL.
          </p>
        )}
      </div>

      {preview && (
        <div className="max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          {!previewError ? (
            <img
              src={preview}
              alt="Package preview"
              onError={() => setPreviewError(true)}
              className="h-56 w-full object-cover"
            />
          ) : (
            <div className="flex h-40 items-center justify-center p-4 text-center text-sm text-red-600">
              Unable to load this image. Check that the URL is publicly
              accessible and points to an image.
            </div>
          )}

          <div className="flex items-center justify-between gap-3 p-3">
            <span className="truncate text-xs text-slate-500">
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
        <p className="text-sm text-red-600" role="alert">
          {error || "The image could not be loaded."}
        </p>
      )}
    </div>
  );
}

export default ImageUploader;
