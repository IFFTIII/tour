import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
} from "react";

import {
  AlertCircle,
  CheckCircle2,
  Edit,
  LoaderCircle,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";

import teamService from "../../features/team/services/teamService";

import ProfileFormFields from "../../features/team/components/ProfileFormFields";
import ProfilePhoto from "../../features/team/components/ProfilePhoto";
import AdminPageHeader from "../../layouts/AdminPageHeader";

import type {
  TeamMember,
  TeamMemberFormValues,
  TeamFilters,
  TeamPagination,
} from "../../features/team/types/team.types";

import type { SocialLinks } from "../../features/team/types/leadership.types";

import type {
  ProfileFormValues,
} from "../../features/team/components/ProfileFormFields";

const initialValues: TeamMemberFormValues = {
  name: "",
  designation: "",
  department: "",
  photoUrl: null,
  biography: "",
  email: "",
  phone: "",
  socialLinks: {},
  displayOrder: 0,
  isPublished: false,
};

const emptyPagination: TeamPagination = {
  currentPage: 1,
  totalPages: 1,
  totalItems: 0,
  itemsPerPage: 10,
  hasNextPage: false,
  hasPreviousPage: false,
};

type FormFieldValue =
  | string
  | number
  | boolean
  | null
  | SocialLinks
  | undefined;

export default function TeamManagementPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [pagination, setPagination] =
    useState<TeamPagination>(emptyPagination);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMember, setEditingMember] =
    useState<TeamMember | null>(null);

  const [values, setValues] =
    useState<TeamMemberFormValues>(initialValues);

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [removePhoto, setRemovePhoto] = useState(false);

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const filters: TeamFilters = {
        page,
        limit: 10,
        search: search.trim() || undefined,
        sortOrder: "asc",
      };

      const result =
        await teamService.getAdminTeamMembers(filters);

      setMembers(result.members);
      setPagination(result.pagination);
    } catch (err) {
      console.error("Failed to load team members:", err);
      setError("Unable to load team members. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    const timeout = window.setTimeout(
      () => {
        void loadMembers();
      },
      search ? 300 : 0
    );

    return () => window.clearTimeout(timeout);
  }, [loadMembers, search]);

  const resetForm = () => {
    setValues(initialValues);
    setPhotoFile(null);
    setRemovePhoto(false);
  };

  const openCreateModal = () => {
    setEditingMember(null);
    resetForm();
    setError("");
    setSuccess("");
    setModalOpen(true);
  };

  const openEditModal = (member: TeamMember) => {
    setEditingMember(member);

    setValues({
      name: member.name,
      designation: member.designation,
      department: member.department,
      photoUrl: member.photoUrl,
      biography: member.biography,
      email: member.email,
      phone: member.phone,
      socialLinks: member.socialLinks ?? {},
      displayOrder: member.displayOrder,
      isPublished: member.isPublished,
    });

    setPhotoFile(null);
    setRemovePhoto(false);
    setError("");
    setSuccess("");
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;

    setModalOpen(false);
    setEditingMember(null);
    resetForm();
  };

  const handleFieldChange = (
    field: string,
    value: FormFieldValue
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

    let savedMember: TeamMember | null = null;
    let profileSaved = false;

    try {
      const payload: TeamMemberFormValues = {
        name: values.name.trim(),
        designation: values.designation.trim(),
        department: values.department?.trim() || null,
        photoUrl: values.photoUrl ?? null,
        biography: values.biography.trim(),
        email: values.email?.trim().toLowerCase() || null,
        phone: values.phone?.trim() || null,
        socialLinks: values.socialLinks ?? {},
        displayOrder: Number(values.displayOrder ?? 0),
        isPublished: Boolean(values.isPublished),
      };

      if (editingMember) {
        savedMember = await teamService.updateTeamMember(
          editingMember.id,
          payload
        );
      } else {
        savedMember = await teamService.createTeamMember(payload);
      }

      profileSaved = true;

      let updatedPhotoUrl = savedMember.photoUrl;

      if (photoFile) {
        updatedPhotoUrl =
          await teamService.uploadTeamMemberPhoto(
            savedMember.id,
            photoFile
          );
      } else if (removePhoto) {
        await teamService.deleteTeamMemberPhoto(savedMember.id);
        updatedPhotoUrl = null;
      }

      setModalOpen(false);
      setEditingMember(null);
      resetForm();

      setSuccess(
        photoFile || removePhoto
          ? editingMember
            ? "Team member and photo updated successfully."
            : "Team member and photo created successfully."
          : editingMember
            ? "Team member updated successfully."
            : "Team member created successfully."
      );

      await loadMembers();
    } catch (err) {
      console.error("Failed to save team member:", err);

      if (profileSaved) {
        setError(
          "Profile details were saved, but the photo operation failed. Your selected photo is still available; try saving again."
        );
      } else {
        setError(
          "Unable to save the team member. Please check the information and try again."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (member: TeamMember) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${member.name}'s team profile?`
    );

    if (!confirmed) return;

    setDeletingId(member.id);
    setError("");
    setSuccess("");

    try {
      await teamService.deleteTeamMember(member.id);

      setSuccess(
        `${member.name}'s profile was deleted successfully.`
      );

      if (members.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await loadMembers();
      }
    } catch (err) {
      console.error("Failed to delete team member:", err);
      setError(
        "Unable to delete this team member. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handlePublicationToggle = async (
    member: TeamMember
  ) => {
    setUpdatingId(member.id);
    setError("");
    setSuccess("");

    try {
      await teamService.updateTeamMember(member.id, {
        isPublished: !member.isPublished,
      });

      setSuccess(
        `${member.name}'s profile was ${
          member.isPublished ? "unpublished" : "published"
        } successfully.`
      );

      await loadMembers();
    } catch (err) {
      console.error(
        "Failed to update publication status:",
        err
      );

      setError(
        "Unable to change publication status. Please try again."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="space-y-4">
        <AdminPageHeader
          title="Team Members Management"
          description="Create and manage the public profiles displayed on your Our Team page."
        />

        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => void loadMembers()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-[#111d2e] dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <RefreshCw
              className={`h-4 w-4 ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#286777]"
          >
            <Plus className="h-5 w-5" />
            Add Team Member
          </button>
        </div>
      </div>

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

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#111d2e]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#9bd5df]">
            <Users className="h-6 w-6" />
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Total team profiles
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {pagination.totalItems}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#111d2e]">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Profiles on this page
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {members.length}
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center dark:border-slate-700 dark:bg-[#111d2e]">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search by name, designation or department..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#367F91] focus:ring-2 focus:ring-[#367F91]/10 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
          />
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#111d2e]">
        <div className="border-b border-slate-200 px-5 py-5 sm:px-6 dark:border-slate-700">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Team Members
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage public profiles independently of staff login accounts.
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-62.5 flex-col items-center justify-center gap-3 text-[#367F91] dark:text-[#78B5C0]">
            <LoaderCircle className="h-8 w-8 animate-spin" />
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Loading team members...
            </p>
          </div>
        ) : members.length === 0 ? (
          <div className="flex min-h-62.5 flex-col items-center justify-center px-6 text-center">
            <Users className="h-12 w-12 text-slate-300 dark:text-slate-600" />

            <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-white">
              {search
                ? "No matching team members"
                : "No team members yet"}
            </h3>

            <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
              {search
                ? "Try a different search term."
                : "Add your first public team profile to get started."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#286777]"
              >
                <Plus className="h-4 w-4" />
                Add Team Member
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {members.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:hover:bg-slate-800/50"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <ProfilePhoto
                      name={member.name}
                      photoUrl={member.photoUrl}
                      size="lg"
                    />

                    <div className="min-w-0">
                      <h3 className="truncate font-bold text-slate-900 dark:text-white">
                        {member.name}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#367F91] dark:text-[#78B5C0]">
                        {member.designation}
                      </p>

                      {member.department && (
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {member.department}
                        </p>
                      )}

                      <span
                        className={[
                          "mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold",
                          member.isPublished
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
                        ].join(" ")}
                      >
                        {member.isPublished
                          ? "Published"
                          : "Unpublished"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        void handlePublicationToggle(member)
                      }
                      disabled={
                        updatingId === member.id ||
                        deletingId === member.id
                      }
                      className={[
                        "rounded-lg border px-3 py-2 text-xs font-semibold transition disabled:opacity-50",
                        member.isPublished
                          ? "border-amber-200 text-amber-700 hover:bg-amber-50 dark:border-amber-800 dark:text-amber-300 dark:hover:bg-amber-900/30"
                          : "border-emerald-200 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-300 dark:hover:bg-emerald-900/30",
                      ].join(" ")}
                    >
                      {updatingId === member.id
                        ? "Updating..."
                        : member.isPublished
                          ? "Unpublish"
                          : "Publish"}
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(member)}
                      disabled={deletingId === member.id}
                      aria-label={`Edit ${member.name}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#367F91] hover:text-[#367F91] disabled:opacity-50 dark:border-slate-600 dark:text-slate-300 dark:hover:border-[#78B5C0] dark:hover:text-[#9bd5df]"
                    >
                      <Edit className="h-4 w-4" />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleDelete(member)}
                      disabled={
                        deletingId === member.id ||
                        updatingId === member.id
                      }
                      aria-label={`Delete ${member.name}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/60 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      {deletingId === member.id ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      ) : (
                        <Trash2 className="h-4 w-4" />
                      )}
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:border-slate-700">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Page {pagination.currentPage} of{" "}
                {Math.max(1, pagination.totalPages)} ·{" "}
                {pagination.totalItems} total profiles
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPage((current) => Math.max(1, current - 1))
                  }
                  disabled={!pagination.hasPreviousPage || loading}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => setPage((current) => current + 1)}
                  disabled={!pagination.hasNextPage || loading}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/60 p-4 py-8 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-member-modal-title"
            className="my-auto w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-[#111d2e]"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5 sm:px-7 dark:border-slate-700">
              <div>
                <h2
                  id="team-member-modal-title"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  {editingMember
                    ? "Edit Team Member"
                    : "Add Team Member"}
                </h2>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Enter the public profile information below.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="max-h-[65vh] overflow-y-auto p-5 sm:p-7">
                <ProfileFormFields
                  mode="team"
                  values={values as ProfileFormValues}
                  onChange={handleFieldChange}
                  disabled={saving}
                  photoFile={photoFile}
                  onPhotoChange={setPhotoFile}
                  removePhoto={removePhoto}
                  onRemovePhotoChange={setRemovePhoto}
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-5 sm:flex-row sm:items-center sm:justify-end sm:px-7 dark:border-slate-700 dark:bg-slate-800/60">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white disabled:opacity-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#367F91] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#286777] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      {editingMember
                        ? "Save Changes"
                        : "Create Team Member"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}