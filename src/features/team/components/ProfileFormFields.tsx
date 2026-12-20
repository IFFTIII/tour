import { useEffect, useState } from "react";
import type { SocialLinks } from "../types/leadership.types";

export interface ProfileFormValues {
  name?: string;
  designation?: string;
  department?: string | null;
  photoUrl?: string | null;
  biography?: string;
  message?: string | null;
  email?: string | null;
  phone?: string | null;
  displayOrder?: number;
  isPublished?: boolean;
  socialLinks?: SocialLinks;
}

type ProfileField =
  | "name"
  | "designation"
  | "department"
  | "photoUrl"
  | "biography"
  | "message"
  | "email"
  | "phone"
  | "displayOrder"
  | "isPublished"
  | "socialLinks";

type ProfileFieldValue =
  | string
  | number
  | boolean
  | null
  | SocialLinks;

interface ProfileFormFieldsProps {
  mode: "leadership" | "team";
  values: ProfileFormValues;
  onChange: (field: ProfileField, value: ProfileFieldValue) => void;
  disabled?: boolean;
  photoFile: File | null;
  onPhotoChange: (file: File | null) => void;
  removePhoto: boolean;
  onRemovePhotoChange: (remove: boolean) => void;
}

const socialFields: {
  key: keyof SocialLinks;
  label: string;
  placeholder: string;
}[] = [
  {
    key: "facebook",
    label: "Facebook",
    placeholder: "https://facebook.com/your-profile",
  },
  {
    key: "instagram",
    label: "Instagram",
    placeholder: "https://instagram.com/your-profile",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    placeholder: "https://linkedin.com/in/your-profile",
  },
  {
    key: "twitter",
    label: "Twitter / X",
    placeholder: "https://x.com/your-profile",
  },
  {
    key: "youtube",
    label: "YouTube",
    placeholder: "https://youtube.com/@your-channel",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    placeholder: "https://wa.me/923000000000",
  },
  {
    key: "website",
    label: "Website",
    placeholder: "https://example.com",
  },
];

const inputClass = [
  "mt-2 w-full rounded-xl border border-slate-300 bg-white",
  "px-4 py-3 text-sm text-slate-800 outline-none transition",
  "placeholder:text-slate-400",
  "focus:border-[#367F91] focus:ring-2 focus:ring-[#367F91]/15",
  "disabled:cursor-not-allowed disabled:bg-slate-100",
  "dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100",
  "dark:placeholder:text-slate-500",
  "dark:disabled:bg-slate-900/60",
].join(" ");

const labelClass =
  "block text-sm font-semibold text-slate-700 dark:text-slate-300";

const MAX_PHOTO_SIZE = 5 * 1024 * 1024;

const ALLOWED_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export default function ProfileFormFields({
  mode,
  values,
  onChange,
  disabled = false,
  photoFile,
  onPhotoChange,
  removePhoto,
  onRemovePhotoChange,
}: ProfileFormFieldsProps) {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState("");

  useEffect(() => {
    if (!photoFile) {
      setPhotoPreview(null);
      return;
    }

    const previewUrl = URL.createObjectURL(photoFile);
    setPhotoPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [photoFile]);

  const updateSocialLink = (
    key: keyof SocialLinks,
    value: string
  ) => {
    onChange("socialLinks", {
      ...(values.socialLinks ?? {}),
      [key]: value.trim() ? value : null,
    });
  };

  const handlePhotoSelection = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError("Choose a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > MAX_PHOTO_SIZE) {
      setPhotoError("The image must be 5 MB or smaller.");
      return;
    }

    setPhotoError("");
    onRemovePhotoChange(false);
    onPhotoChange(file);
  };

  const clearSelectedPhoto = () => {
    onPhotoChange(null);
    setPhotoError("");
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 p-5 dark:border-slate-700">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-slate-200 bg-[#367F91]/10 dark:border-slate-600">
            {photoPreview ? (
              <img
                src={photoPreview}
                alt="Selected profile preview"
                className="h-full w-full object-cover"
              />
            ) : values.photoUrl && !removePhoto ? (
              <img
                src={values.photoUrl}
                alt="Current profile"
                className="h-full w-full object-cover"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <span className="text-3xl font-bold text-[#367F91]">
                {(values.name?.trim().charAt(0) || "?").toUpperCase()}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-slate-900 dark:text-white">
              Profile photo
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Upload a JPEG, PNG, or WebP image. Maximum file size: 5 MB.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <label
                className={[
                  "inline-flex cursor-pointer items-center rounded-lg",
                  "bg-[#367F91] px-4 py-2 text-sm font-semibold text-white",
                  "transition hover:bg-[#286777]",
                  disabled ? "pointer-events-none opacity-50" : "",
                ].join(" ")}
              >
                {photoFile ? "Choose another photo" : "Upload photo"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={disabled}
                  onChange={handlePhotoSelection}
                />
              </label>

              {photoFile && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={clearSelectedPhoto}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Cancel selection
                </button>
              )}

              {values.photoUrl && !removePhoto && !photoFile && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    onRemovePhotoChange(true);
                    onPhotoChange(null);
                    setPhotoError("");
                  }}
                  className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  Remove photo
                </button>
              )}

              {removePhoto && (
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onRemovePhotoChange(false)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-600 dark:text-slate-300"
                >
                  Keep current photo
                </button>
              )}
            </div>

            {photoFile && (
              <p className="mt-2 break-all text-xs text-slate-500 dark:text-slate-400">
                Selected: {photoFile.name}
              </p>
            )}

            {removePhoto && (
              <p className="mt-2 text-xs font-medium text-amber-600 dark:text-amber-400">
                The current photo will be removed when you save.
              </p>
            )}

            {photoError && (
              <p role="alert" className="mt-2 text-xs text-red-600">
                {photoError}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          Full name *
          <input
            type="text"
            value={values.name ?? ""}
            onChange={(event) => onChange("name", event.target.value)}
            placeholder="Enter full name"
            maxLength={100}
            required
            disabled={disabled}
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Designation *
          <input
            type="text"
            value={
              mode === "leadership"
                ? "CEO & Founder"
                : values.designation ?? ""
            }
            onChange={(event) =>
              onChange("designation", event.target.value)
            }
            placeholder="Enter designation"
            maxLength={100}
            required
            disabled={disabled || mode === "leadership"}
            className={inputClass}
          />
        </label>

        {mode === "team" && (
          <label className={labelClass}>
            Department
            <input
              type="text"
              value={values.department ?? ""}
              onChange={(event) =>
                onChange("department", event.target.value)
              }
              placeholder="e.g. Tour Operations"
              maxLength={100}
              disabled={disabled}
              className={inputClass}
            />
          </label>
        )}

        <label className={labelClass}>
          Public email
          <input
            type="email"
            value={values.email ?? ""}
            onChange={(event) =>
              onChange("email", event.target.value || null)
            }
            placeholder="name@example.com"
            maxLength={254}
            disabled={disabled}
            className={inputClass}
          />
        </label>

        <label className={labelClass}>
          Public phone
          <input
            type="tel"
            value={values.phone ?? ""}
            onChange={(event) =>
              onChange("phone", event.target.value || null)
            }
            placeholder="+92 300 0000000"
            maxLength={30}
            disabled={disabled}
            className={inputClass}
          />
        </label>

        {mode === "team" && (
          <label className={labelClass}>
            Display order
            <input
              type="number"
              min={0}
              max={10000}
              step={1}
              value={values.displayOrder ?? 0}
              onChange={(event) =>
                onChange(
                  "displayOrder",
                  event.target.value === ""
                    ? 0
                    : Number(event.target.value)
                )
              }
              disabled={disabled}
              className={inputClass}
            />
          </label>
        )}
      </div>

      <label className={labelClass}>
        Biography *
        <textarea
          value={values.biography ?? ""}
          onChange={(event) =>
            onChange("biography", event.target.value)
          }
          placeholder="Write a short professional biography..."
          rows={6}
          minLength={mode === "leadership" ? 20 : 10}
          maxLength={mode === "leadership" ? 3000 : 2000}
          required
          disabled={disabled}
          className={`${inputClass} resize-y`}
        />
      </label>

      {mode === "leadership" && (
        <label className={labelClass}>
          Message from the Founder
          <textarea
            value={values.message ?? ""}
            onChange={(event) =>
              onChange("message", event.target.value || null)
            }
            placeholder="Write a message or vision for visitors..."
            rows={5}
            maxLength={2000}
            disabled={disabled}
            className={`${inputClass} resize-y`}
          />
        </label>
      )}

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Social media links
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Add only the public profiles you want visitors to see.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {socialFields.map((field) => (
            <label key={field.key} className={labelClass}>
              {field.label}
              <input
                type="url"
                value={values.socialLinks?.[field.key] ?? ""}
                onChange={(event) =>
                  updateSocialLink(field.key, event.target.value)
                }
                placeholder={field.placeholder}
                disabled={disabled}
                className={inputClass}
              />
            </label>
          ))}
        </div>
      </section>

      <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700 dark:bg-slate-800/40">
        <input
          type="checkbox"
          checked={Boolean(values.isPublished)}
          onChange={(event) =>
            onChange("isPublished", event.target.checked)
          }
          disabled={disabled}
          className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#367F91] focus:ring-[#367F91] dark:border-slate-600"
        />

        <span>
          <span className="block text-sm font-semibold text-slate-800 dark:text-slate-100">
            Publish this profile
          </span>
          <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">
            Published profiles are visible on the public Our Team page.
          </span>
        </span>
      </label>
    </div>
  );
}