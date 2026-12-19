
import {
  useEffect,
  useState,
  useRef,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { useQuery, useQueryClient } from "@tanstack/react-query";

import { authService } from "../../features/auth/services/authService";
import {
  AUTH_QUERY_KEY,
  PROFILE_QUERY_KEY,
} from "../../features/auth/hooks/useAuth";
import { useAuthContext } from "../../context/AuthContext";
import { getApiAssetUrl } from "../../services/apiClient";
import AdminPageHeader from "../../layouts/AdminPageHeader";

const MAX_PHOTO_SIZE = 5 * 1024 * 1024;

const ALLOWED_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

function ProfilePage() {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    user,
    updateProfile,
    isUpdatingProfile,
    uploadProfilePhoto,
    isUploadingProfilePhoto,
  } = useAuthContext();

  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");

  const [successMessage, setSuccessMessage] = useState("");
  const [formError, setFormError] = useState("");

  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [photoSuccess, setPhotoSuccess] = useState("");
  const [avatarLoadError, setAvatarLoadError] = useState(false);

  const profileQuery = useQuery({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: () => authService.getProfile(),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const profile = profileQuery.data?.data.user;

  useEffect(() => {
    if (!profile) {
      return;
    }

    setName(profile.name ?? "");
    setPhone(profile.phone ?? "");

    queryClient.setQueryData(AUTH_QUERY_KEY, profile);
  }, [profile, queryClient]);

  useEffect(() => {
    if (!selectedPhoto) {
      setPhotoPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedPhoto);

    setPhotoPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedPhoto]);

  const displayedName = profile?.name ?? user?.name ?? name;

  const initials = (displayedName || "User")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const roleLabel = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : "User";

  const savedAvatarUrl = getApiAssetUrl(
    profile?.avatarUrl ?? user?.avatarUrl
  );

  const displayedAvatarUrl = photoPreview || savedAvatarUrl;

  const cardClass =
    "rounded-3xl border border-white/80 bg-white/75 p-5 shadow-[0_12px_40px_rgba(20,36,61,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)] sm:p-7";

  const inputClass =
    "w-full rounded-xl border border-[#DCE4E8] bg-white px-4 py-3 text-sm text-[#14243D] outline-none transition placeholder:text-[#A3B0B7] focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#78B5C0] dark:focus:ring-[#78B5C0]/15";

  const labelClass =
    "mb-2 block text-sm font-bold text-[#263F59] dark:text-slate-300";

  const handlePhotoChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    setPhotoError("");
    setPhotoSuccess("");

    if (!file) {
      return;
    }

    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError("Please select a JPEG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_PHOTO_SIZE) {
      setPhotoError("Image size cannot exceed 5 MB.");
      event.target.value = "";
      return;
    }

    setSelectedPhoto(file);
    setAvatarLoadError(false);
  };

  const handleCancelPhoto = () => {
    setSelectedPhoto(null);
    setPhotoError("");
    setPhotoSuccess("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handlePhotoUpload = async () => {
    if (!selectedPhoto) {
      setPhotoError("Please select a photo first.");
      return;
    }

    setPhotoError("");
    setPhotoSuccess("");
    setFormError("");
    setSuccessMessage("");

    try {
      const response = await uploadProfilePhoto(selectedPhoto);
      const updatedUser = response.data.user;

      queryClient.setQueryData(PROFILE_QUERY_KEY, response);
      queryClient.setQueryData(AUTH_QUERY_KEY, updatedUser);

      setSelectedPhoto(null);
      setAvatarLoadError(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setPhotoSuccess("Your profile photo has been updated successfully.");

      await queryClient.invalidateQueries({
        queryKey: PROFILE_QUERY_KEY,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to upload your photo. Please try again.";

      setPhotoError(message);
    }
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setFormError("");
    setSuccessMessage("");

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 3 || trimmedName.length > 50) {
      setFormError("Name must be between 3 and 50 characters.");
      return;
    }

    if (trimmedPhone.length > 20) {
      setFormError("Phone number cannot exceed 20 characters.");
      return;
    }

    try {
      const response = await updateProfile({
        name: trimmedName,
        phone: trimmedPhone || null,
      });

      const updatedUser = response.data.user;

      queryClient.setQueryData(PROFILE_QUERY_KEY, response);
      queryClient.setQueryData(AUTH_QUERY_KEY, updatedUser);

      setName(updatedUser.name);
      setPhone(updatedUser.phone ?? "");

      setSuccessMessage(
        "Your account information has been updated successfully."
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Unable to update your account. Please try again.";

      setFormError(message);
    }
  };

  if (profileQuery.isPending) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="My Account"
          description="View your account details and manage your personal information."
        />

        <div className="flex min-h-[40vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#367F91]/20 border-t-[#367F91] dark:border-[#78B5C0]/20 dark:border-t-[#78B5C0]" />

            <p className="mt-4 text-sm font-medium text-[#53616A] dark:text-slate-300">
              Loading your account...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (profileQuery.isError) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="My Account"
          description="View your account details and manage your personal information."
        />

        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-rose-400/20 dark:bg-rose-950/40">
          <h2 className="font-bold text-red-800 dark:text-rose-300">
            Unable to load your account
          </h2>

          <p className="mt-2 text-sm text-red-700 dark:text-rose-200">
            Please check your connection and try again.
          </p>

          <button
            type="button"
            onClick={() => void profileQuery.refetch()}
            className="mt-4 rounded-xl bg-[#367F91] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#286b7b]"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="My Account"
        description="View your account details and manage your personal information."
      />

      {/* Profile Summary and Photo */}
      <section className={cardClass}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-linear-to-br from-[#14243D] to-[#367F91] text-2xl font-extrabold text-white shadow-lg shadow-[#14243D]/15 dark:border-slate-700">
            {displayedAvatarUrl && !avatarLoadError ? (
              <img
                src={displayedAvatarUrl}
                alt={`${displayedName}'s profile`}
                className="h-full w-full object-cover"
                onError={() => setAvatarLoadError(true)}
              />
            ) : (
              initials || "U"
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-xl font-extrabold text-[#14243D] dark:text-slate-100">
              {displayedName}
            </h2>

            <p className="mt-1 break-all text-sm text-[#71818B] dark:text-slate-400">
              {profile?.email ?? user?.email}
            </p>

            <span className="mt-3 inline-flex rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-3 py-1 text-xs font-bold text-[#246779] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
              {roleLabel}
            </span>
          </div>
        </div>

        <div className="mt-6 border-t border-[#14243D]/10 pt-5 dark:border-white/10">
          <h3 className="text-sm font-extrabold text-[#14243D] dark:text-slate-100">
            Change Profile Photo
          </h3>

          <p className="mt-1 text-sm text-[#71818B] dark:text-slate-400">
            Upload a new photo for your TourFlow account.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoChange}
            disabled={isUploadingProfilePhoto}
            className="mt-4 block w-full text-sm text-[#53616A] file:mr-4 file:rounded-xl file:border-0 file:bg-[#367F91]/10 file:px-4 file:py-2.5 file:text-sm file:font-bold file:text-[#246779] hover:file:bg-[#367F91]/20 dark:text-slate-300 dark:file:bg-[#367F91]/20 dark:file:text-[#9BD4DE]"
          />

          <p className="mt-2 text-xs text-[#71818B] dark:text-slate-400">
            Accepted formats: JPEG, PNG and WebP. Maximum size: 5 MB.
          </p>

          {photoError && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-rose-400/20 dark:bg-rose-950/40 dark:text-rose-300"
            >
              {photoError}
            </div>
          )}

          {photoSuccess && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              {photoSuccess}
            </div>
          )}

          {selectedPhoto && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <p className="min-w-0 flex-1 truncate text-sm font-medium text-[#53616A] dark:text-slate-300">
                Selected: {selectedPhoto.name}
              </p>

              <button
                type="button"
                onClick={handleCancelPhoto}
                disabled={isUploadingProfilePhoto}
                className="rounded-xl border border-[#DCE4E8] px-4 py-2.5 text-sm font-bold text-[#53616A] transition hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => void handlePhotoUpload()}
                disabled={isUploadingProfilePhoto}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#367F91] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#286b7b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isUploadingProfilePhoto ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Uploading...
                  </>
                ) : (
                  "Upload Photo"
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Personal Information */}
      <section className={cardClass}>
        <div className="mb-6 border-b border-[#14243D]/10 pb-5 dark:border-white/10">
          <h2 className="text-lg font-extrabold text-[#14243D] dark:text-slate-100">
            Personal Information
          </h2>

          <p className="mt-1 text-sm text-[#71818B] dark:text-slate-400">
            Update the personal information associated with your account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="profile-name" className={labelClass}>
              Full Name
            </label>

            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setSuccessMessage("");
                setFormError("");
              }}
              minLength={3}
              maxLength={50}
              required
              autoComplete="name"
              placeholder="Enter your full name"
              className={inputClass}
            />

            <p className="mt-1.5 text-xs text-[#71818B] dark:text-slate-400">
              Your name must contain between 3 and 50 characters.
            </p>
          </div>

          <div>
            <label htmlFor="profile-email" className={labelClass}>
              Email Address
            </label>

            <input
              id="profile-email"
              type="email"
              value={profile?.email ?? user?.email ?? ""}
              readOnly
              disabled
              className="w-full cursor-not-allowed rounded-xl border border-[#DCE4E8] bg-[#F3F6F7] px-4 py-3 text-sm text-[#71818B] outline-none dark:border-white/10 dark:bg-slate-800/50 dark:text-slate-500"
            />

            <p className="mt-1.5 text-xs text-[#71818B] dark:text-slate-400">
              Email address is currently read-only.
            </p>
          </div>

          <div>
            <label htmlFor="profile-phone" className={labelClass}>
              Phone Number
            </label>

            <input
              id="profile-phone"
              type="tel"
              value={phone}
              onChange={(event) => {
                setPhone(event.target.value);
                setSuccessMessage("");
                setFormError("");
              }}
              maxLength={20}
              autoComplete="tel"
              placeholder="Enter your phone number"
              className={inputClass}
            />

            <p className="mt-1.5 text-xs text-[#71818B] dark:text-slate-400">
              Optional. Maximum 20 characters.
            </p>
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:border-rose-400/20 dark:bg-rose-950/40 dark:text-rose-300"
            >
              {formError}
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              {successMessage}
            </div>
          )}

          <div className="flex flex-col gap-3 border-t border-[#14243D]/10 pt-5 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-[#71818B] dark:text-slate-400">
              Your changes will be saved to your TourFlow account.
            </p>

            <button
              type="submit"
              disabled={isUpdatingProfile}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#367F91] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#367F91]/15 transition hover:bg-[#286b7b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUpdatingProfile ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Saving Changes...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ProfilePage;
