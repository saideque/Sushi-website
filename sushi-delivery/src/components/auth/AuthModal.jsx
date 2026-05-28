"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { CloseIcon, UserIcon, ArrowRightIcon } from "@/components/ui/Icons";
import { useAuth } from "@/lib/store/AuthContext";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function AuthModal() {
  const { open, closeAuth, user, signOut } = useAuth();
  const [mode, setMode] = useState("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const supabaseReady = isSupabaseConfigured();

  function reset() {
    setEmail("");
    setPassword("");
    setName("");
    setError(null);
    setSuccess(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    const supabase = getSupabaseClient();
    if (!supabase) {
      setError("Authentication is not configured. Add your Supabase credentials.");
      setLoading(false);
      return;
    }

    try {
      if (mode === "sign-in") {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) throw err;
        setSuccess("Signed in.");
        setTimeout(closeAuth, 700);
      } else {
        const { error: err } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { display_name: name } },
        });
        if (err) throw err;
        setSuccess("Check your email for a confirmation link.");
      }
    } catch (err) {
      setError(err?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  // Signed-in panel
  if (user) {
    return (
      <Modal open={open} onClose={closeAuth} ariaLabel="Account">
        <div className="p-7">
          <header className="flex items-start justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <div
                aria-hidden
                className="h-12 w-12 rounded-full grid place-items-center"
                style={{
                  background: "radial-gradient(circle, oklch(64% 0.24 25 / 0.2) 0%, transparent 70%)",
                  boxShadow: "inset 0 0 0 1px oklch(64% 0.24 25 / 0.4)",
                }}
              >
                <UserIcon className="text-[1.25rem] text-[var(--color-accent)]" />
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-[1.5rem] tracking-[var(--tracking-tight)] leading-none">
                  Welcome back
                </h2>
                <p className="mt-1 text-[0.875rem] text-[var(--color-ink-muted)] truncate max-w-[26ch]">
                  {user.email}
                </p>
              </div>
            </div>
            <IconButton label="Close" onClick={closeAuth}>
              <CloseIcon />
            </IconButton>
          </header>

          <div className="space-y-2">
            <button
              type="button"
              className="w-full flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3.5 text-left text-[0.9375rem] hover:border-[var(--color-rule-strong)]"
            >
              Order history
              <ArrowRightIcon className="text-[var(--color-ink-muted)]" />
            </button>
            <button
              type="button"
              className="w-full flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3.5 text-left text-[0.9375rem] hover:border-[var(--color-rule-strong)]"
            >
              Saved addresses
              <ArrowRightIcon className="text-[var(--color-ink-muted)]" />
            </button>
            <button
              type="button"
              className="w-full flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3.5 text-left text-[0.9375rem] hover:border-[var(--color-rule-strong)]"
            >
              Notifications
              <ArrowRightIcon className="text-[var(--color-ink-muted)]" />
            </button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={async () => { await signOut(); closeAuth(); }}
            className="w-full mt-5"
          >
            Sign out
          </Button>
        </div>
      </Modal>
    );
  }

  // Sign-in / Sign-up forms
  return (
    <Modal open={open} onClose={closeAuth} ariaLabel={mode === "sign-in" ? "Sign in" : "Create account"}>
      <div className="p-7">
        <header className="flex items-start justify-between gap-3 mb-6">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.15em] text-[var(--color-accent)]">
              {mode === "sign-in" ? "Welcome back" : "First time here?"}
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.875rem] tracking-[var(--tracking-tight)] leading-[1.0]">
              {mode === "sign-in" ? "Sign in" : "Create account"}
            </h2>
          </div>
          <IconButton label="Close" onClick={closeAuth}>
            <CloseIcon />
          </IconButton>
        </header>

        {!supabaseReady && (
          <p className="mb-5 rounded-[var(--radius-md)] border border-[var(--color-warn)] bg-[oklch(82%_0.16_80_/_0.06)] px-4 py-3 text-[0.8125rem] text-[var(--color-warn)]">
            Auth is paused — Supabase env vars not detected. Add them to enable sign-in.
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {mode === "sign-up" && (
            <Field
              id="auth-name"
              label="Name"
              autoComplete="name"
              value={name}
              onChange={setName}
            />
          )}
          <Field
            id="auth-email"
            type="email"
            label="Email"
            autoComplete="email"
            required
            value={email}
            onChange={setEmail}
          />
          <Field
            id="auth-password"
            type="password"
            label="Password"
            autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
            minLength={6}
            required
            value={password}
            onChange={setPassword}
          />

          {error && (
            <p role="alert" className="rounded-[var(--radius-md)] border border-[var(--color-danger)] bg-[oklch(64%_0.24_25_/_0.08)] px-4 py-3 text-[0.8125rem] text-[var(--color-accent-hot)]">
              {error}
            </p>
          )}
          {success && (
            <p role="status" className="rounded-[var(--radius-md)] border border-[var(--color-success)] bg-[oklch(72%_0.16_145_/_0.08)] px-4 py-3 text-[0.8125rem] text-[var(--color-success)]">
              {success}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full"
            loading={loading}
            rightIcon={<ArrowRightIcon />}
          >
            {mode === "sign-in" ? "Sign in" : "Create account"}
          </Button>
        </form>

        <p className="mt-5 text-center text-[0.8125rem] text-[var(--color-ink-muted)]">
          {mode === "sign-in" ? "New here?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => { setMode(mode === "sign-in" ? "sign-up" : "sign-in"); reset(); }}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-hot)] focus-visible:outline-none focus-visible:text-[var(--color-accent-hot)] underline-offset-4 hover:underline"
          >
            {mode === "sign-in" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </div>
    </Modal>
  );
}

function Field({ id, label, type = "text", value, onChange, required, autoComplete, minLength }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block mb-1.5 font-[family-name:var(--font-mono)] text-[0.6875rem] uppercase tracking-[0.1em] text-[var(--color-ink-muted)]"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        minLength={minLength}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-[var(--radius-md)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] px-4 py-3 text-[0.9375rem] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] focus-visible:outline-none focus-visible:border-[var(--color-focus)] focus-visible:ring-2 focus-visible:ring-[var(--color-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper)] transition-[border-color,box-shadow] duration-[var(--dur-fast)]"
      />
    </div>
  );
}

export default AuthModal;
