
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
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal information */}
        <div className="space-y-4">
          <div className="border-b border-white/60 pb-3">
            <h3 className="text-sm font-bold text-slate-800">
              Personal Information
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Enter the staff member's contact details.
            </p>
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
        <div className="space-y-4">
          <div className="border-b border-white/60 pb-3">
            <h3 className="text-sm font-bold text-slate-800">
              Account Settings
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Configure the staff member's access and credentials.
            </p>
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

          <div className="flex items-start gap-3 rounded-xl border border-blue-400/20 bg-blue-400/5 p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/10 text-blue-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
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

            <p className="text-xs leading-5 text-slate-600">
              {mode === "create"
                ? "Use a strong password with at least 8 characters. Share login credentials securely with the staff member."
                : "Leave the password field blank if you do not want to change the existing password. A new password must contain at least 8 characters."}
            </p>
          </div>
        </div>

        {/* Form actions */}
        <div className="flex flex-wrap justify-end gap-3 border-t border-white/60 pt-5">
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
