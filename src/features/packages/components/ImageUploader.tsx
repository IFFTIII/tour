
import { useEffect, useState } from "react";
import Button from "../../../components/ui/Button";

export type PackageImageValue = File | string | null;

interface ImageUploaderProps {
  value: PackageImageValue;
  onChange: (value: PackageImageValue) => void;
  maxSize: number;
  acceptedTypes: string[];
  disabled?: boolean;
  error?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function ImageUploader({
  value,
  onChange,
  maxSize,
  acceptedTypes,
  disabled = false,
  error,
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState("");

  useEffect(() => {
    if (value instanceof File) {
      const objectUrl = URL.createObjectURL(value);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }

    setPreview(value || null);
  }, [value]);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setFileError("");

    if (!acceptedTypes.includes(file.type)) {
      setFileError("Please select a supported image format.");
      event.target.value = "";
      return;
    }

    if (file.size > maxSize) {
      setFileError(
        `Image size must not exceed ${formatFileSize(maxSize)}.`
      );
      event.target.value = "";
      return;
    }

    onChange(file);
    event.target.value = "";
  };

  const handleRemove = () => {
    onChange(null);
    setFileError("");
  };

  const accept = acceptedTypes.join(",");

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-800">
          Package Image
        </h3>

        <p className="mt-1 text-xs text-slate-500">
          Upload a clear, high-quality image for your tour package.
        </p>
      </div>

      {preview ? (
        <div className="relative max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <img
            src={preview}
            alt="Package preview"
            className="h-56 w-full object-cover"
          />

          <div className="flex items-center justify-between gap-3 p-3">
            <span className="truncate text-xs text-slate-500">
              {value instanceof File ? value.name : "Current package image"}
            </span>

            <div className="flex shrink-0 gap-2">
              <label
                className={`cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 ${
                  disabled ? "pointer-events-none opacity-50" : ""
                }`}
              >
                Replace
                <input
                  type="file"
                  accept={accept}
                  disabled={disabled}
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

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
        </div>
      ) : (
        <label
          className={`flex min-h-48 max-w-md cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-blue-400 hover:bg-blue-50 ${
            disabled ? "pointer-events-none opacity-50" : ""
          }`}
        >
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl text-blue-600">
            ↑
          </span>

          <span className="text-sm font-semibold text-slate-800">
            Click to upload an image
          </span>

          <span className="mt-1 text-xs text-slate-500">
            {acceptedTypes.map((type) => type.split("/")[1]).join(", ")}
            {" · "}
            Maximum {formatFileSize(maxSize)}
          </span>

          <input
            type="file"
            accept={accept}
            disabled={disabled}
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      )}

      {(fileError || error) && (
        <p className="text-sm text-red-600" role="alert">
          {fileError || error}
        </p>
      )}
    </div>
  );
}

export default ImageUploader;
