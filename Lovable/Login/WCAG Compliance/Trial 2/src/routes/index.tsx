import { createFileRoute } from "@tanstack/react-router";
import { useId, useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in to your account" },
      { name: "description", content: "Sign in with your email and password." },
      { property: "og:title", content: "Sign in to your account" },
      { property: "og:description", content: "Sign in with your email and password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

function Login() {
  const emailId = useId();
  const pwId = useId();
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim();
    const password = String(f.get("password") ?? "");
    const next: typeof errors = {};
    if (!email) next.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter an email address like name@example.com.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (next.email) document.getElementById(emailId)?.focus();
    else if (next.password) document.getElementById(pwId)?.focus();
    setStatus(Object.keys(next).length ? "Please fix the errors below." : "Signing in…");
  }

  const field =
    "mt-1 block w-full rounded-md border-2 border-input bg-background px-3 py-2.5 text-base text-foreground focus:outline-none focus-visible:ring-4 focus-visible:ring-ring aria-[invalid=true]:border-destructive";
  const link = "font-medium text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring rounded-sm";

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-12">
      <div className="w-full max-w-md rounded-xl bg-card p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-card-foreground">Sign in</h1>
        <p className="mt-2 text-muted-foreground">Welcome back. Fields marked with * are required.</p>
        <p role="status" aria-live="polite" className="mt-4 text-sm font-medium text-foreground">{status}</p>
        <form noValidate onSubmit={onSubmit} className="mt-2 space-y-5">
          <div>
            <label htmlFor={emailId} className="block font-medium text-foreground">Email address *</label>
            <input id={emailId} name="email" type="email" autoComplete="email" required aria-required="true"
              aria-invalid={!!errors.email} aria-describedby={errors.email ? `${emailId}-err` : undefined} className={field} />
            {errors.email && <p id={`${emailId}-err`} className="mt-1 text-sm font-medium text-destructive">Error: {errors.email}</p>}
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor={pwId} className="block font-medium text-foreground">Password *</label>
              <a href="#forgot-password" className={`text-sm ${link}`}>Forgot password?</a>
            </div>
            <input id={pwId} name="password" type="password" autoComplete="current-password" required aria-required="true"
              aria-invalid={!!errors.password} aria-describedby={errors.password ? `${pwId}-err` : undefined} className={field} />
            {errors.password && <p id={`${pwId}-err`} className="mt-1 text-sm font-medium text-destructive">Error: {errors.password}</p>}
          </div>
          <button type="submit" className="min-h-11 w-full rounded-md bg-primary px-4 py-3 text-base font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2">
            Log in
          </button>
        </form>
        <p className="mt-6 text-center text-foreground">
          Don't have an account? <a href="#sign-up" className={link}>Sign up</a>
        </p>
      </div>
    </main>
  );
}
