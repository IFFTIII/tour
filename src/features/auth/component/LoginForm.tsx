
import { useState, type FormEvent } from "react";

import type { LoginCredentials } from "../types/auth.types";

import TextInput from "../../../components/ui/TextInput";
import PasswordInput from "../../../components/ui/PasswordInput";
import Button from "../../../components/ui/Button";

import FormError from "./FormError";

interface LoginFormProps {
  onSubmit: (credentials: LoginCredentials) => Promise<void>;
  loading?: boolean;
}

function LoginForm({
  onSubmit,
  loading = false,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setError("");

    try {
      await onSubmit({
        email: email.trim(),
        password,
      });
    } catch {
      setError(
        "Unable to sign in. Please check your credentials.",
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative space-y-6"
    >
      <FormError message={error} />

      <div className="space-y-5">
        <TextInput
          label="Email Address"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="Enter your email"
          required
        />

        <PasswordInput
          label="Password"
          value={password}
          onChange={setPassword}
          placeholder="Enter your password"
          required
        />
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          block
          loading={loading}
          disabled={loading}
        >
          Sign In
        </Button>
      </div>
    </form>
  );
}

export default LoginForm;
