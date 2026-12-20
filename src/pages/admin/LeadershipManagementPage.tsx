import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  RefreshCw,
  Save,
} from "lucide-react";

import leadershipService from "../../features/team/services/leadershipService";

import ProfileFormFields from "../../features/team/components/ProfileFormFields";
import ProfilePhoto from "../../features/team/components/ProfilePhoto";
import AdminPageHeader from "../../layouts/AdminPageHeader";

import type {
  Leadership,
  LeadershipFormValues,
  SocialLinks,
} from "../../features/team/types/leadership.types";

import type {
  ProfileFormValues,
} from "../../features/team/components/ProfileFormFields";

const initialValues: LeadershipFormValues = {
  name: "",
  photoUrl: null,
  biography: "",
  message: "",
  email: "",
  phone: "",
  socialLinks: {},
  isPublished: false,
};

type ProfileFieldValue =
  | string
  | number
  | boolean
  | null
  | SocialLinks;

export default function LeadershipManagementPage() {
  const [leadership, setLeadership] =
    useState<Leadership | null>(null);

  const [values, setValues] =
    useState<LeadershipFormValues>(initialValues);

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [removePhoto, setRemovePhoto] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadLeadership = useCallback(async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const result =
        await leadershipService.getAdminLeadership();

      setLeadership(result);

      if (result) {
        setValues({
          name: result.name,
          photoUrl: result.photoUrl,
          biography: result.biography,
          message: result.message,
          email: result.email,
          phone: result.phone,
          socialLinks: result.socialLinks ?? {},
          isPublished: result.isPublished,
        });
      } else {
        setValues(initialValues);
      }

      setPhotoFile(null);
      setRemovePhoto(false);
    } catch (err) {
      console.error(
        "Failed to load leadership profile:",
        err
      );

      setError(
        "Unable to load the leadership profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadLeadership();
  }, [loadLeadership]);

  const handleFieldChange = (
    field: string,
    value: ProfileFieldValue
  ) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    let profileSaved = false;

    try {
      const payload: LeadershipFormValues = {
        name: values.name.trim(),
        photoUrl: values.photoUrl ?? null,
        biography: values.biography.trim(),
        message: values.message?.trim() || null,
        email: values.email?.trim().toLowerCase() || null,
        phone: values.phone?.trim() || null,
        socialLinks: values.socialLinks ?? {},
        isPublished: Boolean(values.isPublished),
      };

      const savedLeadership = leadership
        ? await leadershipService.updateLeadership(payload)
        : await leadershipService.upsertLeadership(payload);

      profileSaved = true;
      setLeadership(savedLeadership);

      let updatedPhotoUrl = savedLeadership.photoUrl;

      if (photoFile) {
        updatedPhotoUrl =
          await leadershipService.uploadLeadershipPhoto(
            photoFile
          );
      } else if (removePhoto) {
        await leadershipService.deleteLeadershipPhoto();
        updatedPhotoUrl = null;
      }

      const updatedLeadership: Leadership = {
        ...savedLeadership,
        photoUrl: updatedPhotoUrl,
      };

      setLeadership(updatedLeadership);

      setValues({
        name: updatedLeadership.name,
        photoUrl: updatedLeadership.photoUrl,
        biography: updatedLeadership.biography,
        message: updatedLeadership.message,
        email: updatedLeadership.email,
        phone: updatedLeadership.phone,
        socialLinks: updatedLeadership.socialLinks ?? {},
        isPublished: updatedLeadership.isPublished,
      });

      setPhotoFile(null);
      setRemovePhoto(false);

      setSuccess(
        photoFile || removePhoto
          ? "Leadership profile and photo saved successfully."
          : "Leadership profile saved successfully."
      );
    } catch (err) {
      console.error(
        "Failed to save leadership profile:",
        err
      );

      setError(
        profileSaved
          ? "Profile details were saved, but the photo operation failed. Your selected photo is still available; try saving again."
          : "Unable to save the leadership profile. Please check your information and try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="space-y-4">
        <AdminPageHeader
          title="Leadership Management"
          description="Manage the CEO & Founder profile displayed at the beginning of your public Our Team page."
        />

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => void loadLeadership()}
            disabled={loading || saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-[#111d2e] dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-100 items-center justify-center">
          <div className="flex flex-col items-center gap-3 text-[#367F91]">
            <LoaderCircle className="h-9 w-9 animate-spin" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Loading leadership profile...
            </p>
          </div>
        </div>
      ) : (
        <>
          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{success}</p>
            </div>
          )}

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-[#111d2e]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <ProfilePhoto
                  name={values.name || "CEO & Founder"}
                  photoUrl={values.photoUrl}
                  size="lg"
                />

                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    {values.name || "CEO & Founder"}
                  </h2>

                  <p className="mt-1 text-sm text-[#367F91] dark:text-[#78B5C0]">
                    CEO & Founder
                  </p>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Separate leadership profile
                  </p>
                </div>
              </div>

              <span
                className={[
                  "inline-flex w-fit items-center rounded-full px-3 py-1.5 text-xs font-semibold",
                  values.isPublished
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                    : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
                ].join(" ")}
              >
                {values.isPublished
                  ? "Published"
                  : "Unpublished"}
              </span>
            </div>
          </section>

          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111d2e]"
          >
            <div className="border-b border-slate-200 px-5 py-5 sm:px-7 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {leadership
                  ? "Edit Leadership Profile"
                  : "Create Leadership Profile"}
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Complete the information below to manage the
                public CEO & Founder profile.
              </p>
            </div>

            <div className="p-5 sm:p-7">
              <ProfileFormFields
                mode="leadership"
                values={values as ProfileFormValues}
                onChange={handleFieldChange}
                disabled={saving}
                photoFile={photoFile}
                onPhotoChange={setPhotoFile}
                removePhoto={removePhoto}
                onRemovePhotoChange={setRemovePhoto}
              />
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 dark:border-slate-700 dark:bg-slate-800/60">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {leadership
                  ? "Changes will update the existing leadership profile."
                  : "A new CEO & Founder profile will be created."}
              </p>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#367F91] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#286777] focus:outline-none focus:ring-2 focus:ring-[#367F91] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-slate-900"
              >
                {saving ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    {leadership
                      ? "Save Changes"
                      : "Create Profile"}
                  </>
                )}
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}