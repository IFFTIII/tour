
import { useEffect, useState, type FormEvent } from "react";

import Button from "../../../components/ui/Button";
import Modal from "../../../components/ui/Modal";
import TextInput from "../../../components/ui/TextInput";
import Select from "../../../components/ui/Select";

import type {
  StaffFormValues,
  StaffRole,
} from "../types/staff.types";

interface StaffFormModalProps {
  open: boolean;
  mode: "create" | "edit";
  initialValues?: Partial<StaffFormValues>;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (values: StaffFormValues) => void | Promise<void>;
}

const emptyValues: StaffFormValues = {
  name: "",
  email: "",
  phone: "",
  role: "staff",
  password: "",
};

function StaffFormModal({
  open,
  mode,
  initialValues,
  loading = false,
  onClose,
  onSubmit,
}: StaffFormModalProps) {
  const [values, setValues] = useState<StaffFormValues>(emptyValues);
  const [errors, setErrors] = useState<
    Partial<Record<keyof StaffFormValues, string>>
  >({});

  useEffect(() => {
    if (open) {
      setValues({
        ...emptyValues,
        ...initialValues,
        password: "",
      });
      setErrors({});
    }
  }, [open, initialValues]);

  const updateField = <K extends keyof StaffFormValues>(
    field: K,
    value: StaffFormValues[K]
  ) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<
      Record<keyof StaffFormValues, string>
    > = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = "Name must contain at least 2 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (
      values.phone.trim() &&
      !/^[+()\d\s-]{7,20}$/.test(values.phone.trim())
    ) {
      nextErrors.phone = "Enter a valid phone number.";
    }

    if (mode === "create" && values.password.length < 8) {
      nextErrors.password = "Password must contain at least 8 characters.";
    }

    if (mode === "edit" && values.password && values.password.length < 8) {
      nextErrors.password = "Password must contain at least 8 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) return;

    const payload: StaffFormValues = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
    };

    await onSubmit(payload);
  };

  return (
    <Modal
      open={open}
      title={mode === "create" ? "Add Staff Member" : "Edit Staff Member"}
      onClose={onClose}
    >
      <form
        onSubmit={handleSubmit}
        className="
          relative isolate space-y-6 overflow-hidden rounded-2xl
          border border-white/70
          bg-linear-to-br from-white/75 via-[#FAF9F5]/70 to-[#DCE2E3]/55
          p-4 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl
          dark:border-slate-700/80
          dark:bg-linear-to-br dark:from-slate-800/95
          dark:via-slate-900/90 dark:to-[#14243D]/90
          dark:shadow-black/20
          sm:p-6
        "
      >
        {/* Glass decorations */}
        <div
          className="
            pointer-events-none absolute -right-12 -top-12
            h-40 w-40 rounded-full bg-[#78B5C0]/15 blur-3xl
            dark:bg-[#367F91]/15
          "
        />
        <div
          className="
            pointer-events-none absolute -bottom-12 -left-12
            h-36 w-36 rounded-full bg-[#263F59]/10 blur-3xl
            dark:bg-[#78B5C0]/10
          "
        />

        {/* Personal information */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-start gap-3 border-b border-[#DCE2E3]/80 pb-3 dark:border-slate-700/80">
            <span
              className="
                flex h-9 w-9 shrink-0 items-center justify-center
                rounded-xl border border-[#367F91]/20
                bg-[#367F91]/10 text-[#367F91]
                dark:border-[#78B5C0]/25
                dark:bg-[#367F91]/20 dark:text-[#A9D6DE]
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
                />
              </svg>
            </span>

            <div>
              <h3 className="text-sm font-bold text-[#14243D] dark:text-slate-100">
                Personal Information
              </h3>
              <p className="mt-1 text-xs text-[#53616A] dark:text-slate-400">
                Enter the staff member's contact details.
              </p>
            </div>
          </div>

          <TextInput
            label="Full Name"
            name="name"
            value={values.name}
            onChange={(value) => updateField("name", value)}
            placeholder="Enter full name"
            error={errors.name}
            required
            disabled={loading}
          />

          <TextInput
            label="Email Address"
            name="email"
            type="email"
            value={values.email}
            onChange={(value) => updateField("email", value)}
            placeholder="name@example.com"
            error={errors.email}
            required
            disabled={loading}
          />

          <TextInput
            label="Phone Number"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(value) => updateField("phone", value)}
            placeholder="Enter phone number"
            error={errors.phone}
            disabled={loading}
          />
        </div>

        {/* Account settings */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-start gap-3 border-b border-[#DCE2E3]/80 pb-3 dark:border-slate-700/80">
            <span
              className="
                flex h-9 w-9 shrink-0 items-center justify-center
                rounded-xl border border-[#A77E5A]/20
                bg-[#A77E5A]/10 text-[#805B3D]
                dark:border-[#C49A75]/30
                dark:bg-[#A77E5A]/20 dark:text-[#D8B28E]
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 5V3h8v2m-8 6h8m-8 4h5"
                />
              </svg>
            </span>

            <div>
              <h3 className="text-sm font-bold text-[#14243D] dark:text-slate-100">
                Account Settings
              </h3>
              <p className="mt-1 text-xs text-[#53616A] dark:text-slate-400">
                Configure the staff member's access and credentials.
              </p>
            </div>
          </div>

          <Select
            label="Staff Role"
            value={values.role}
            onChange={(value) => updateField("role", value as StaffRole)}
            options={[
              { label: "Staff", value: "staff" },
              { label: "Administrator", value: "admin" },
            ]}
            disabled={loading}
          />

          <TextInput
            label={
              mode === "create"
                ? "Password"
                : "New Password (optional)"
            }
            name="password"
            type="password"
            value={values.password}
            onChange={(value) => updateField("password", value)}
            placeholder={
              mode === "create"
                ? "Enter a password"
                : "Leave blank to keep current password"
            }
            error={errors.password}
            required={mode === "create"}
            disabled={loading}
          />

          {/* Password guidance */}
          <div
            className="
              flex items-start gap-3 rounded-xl
              border border-[#367F91]/20 bg-[#367F91]/5
              p-3 backdrop-blur-xl
              dark:border-[#78B5C0]/25
              dark:bg-[#367F91]/15
            "
          >
            <span
              className="
                flex h-8 w-8 shrink-0 items-center justify-center
                rounded-lg border border-[#367F91]/20
                bg-white/60 text-[#367F91]
                dark:border-[#78B5C0]/25
                dark:bg-slate-800/70 dark:text-[#A9D6DE]
              "
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3m0 4h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z"
                />
              </svg>
            </span>

            <p className="text-xs leading-5 text-[#53616A] dark:text-slate-300">
              {mode === "create"
                ? "Use a strong password with at least 8 characters. Share login credentials securely with the staff member."
                : "Leave the password field blank if you do not want to change the existing password. A new password must contain at least 8 characters."}
            </p>
          </div>
        </div>

        {/* Form actions */}
        <div
          className="
            relative z-10 flex flex-wrap justify-end gap-3
            border-t border-[#DCE2E3]/80 pt-5
            dark:border-slate-700/80
          "
        >
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>

          <Button type="submit" loading={loading} disabled={loading}>
            {mode === "create" ? "Create Staff" : "Save Changes"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default StaffFormModal;
