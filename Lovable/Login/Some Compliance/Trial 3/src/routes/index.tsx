import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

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
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    const next: typeof errors = {};
    if (!email) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email, like name@example.com.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (next.email) document.getElementById("email")?.focus();
    else if (next.password) document.getElementById("password")?.focus();
    else setStatus("Signing you in…");
  }

  const input =
    "mt-1 block w-full rounded-md border border-input bg-background px-3 py-2.5 text-base text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-[invalid=true]:border-destructive";
  const link = "font-medium text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-sm";

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4 py-12">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-card-foreground">Sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">Welcome back. Please enter your details.</p>
        <form noValidate onSubmit={onSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-card-foreground">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required aria-required="true"
              aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={input} />
            {errors.email && <p id="email-error" className="mt-1 text-sm text-destructive">{errors.email}</p>}
          </div>
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium text-card-foreground">Password</label>
              <a href="#forgot-password" className={`text-sm ${link}`}>Forgot password?</a>
            </div>
            <input id="password" name="password" type="password" autoComplete="current-password" required aria-required="true"
              aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} className={input} />
            {errors.password && <p id="password-error" className="mt-1 text-sm text-destructive">{errors.password}</p>}
          </div>
          <button type="submit" className="min-h-11 w-full rounded-md bg-primary px-4 py-2.5 font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            Log in
          </button>
          <p role="status" aria-live="polite" className="text-center text-sm text-muted-foreground">{status}</p>
        </form>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Don't have an account? <a href="#sign-up" className={link}>Sign up</a>
        </p>
      </div>
    </main>
  );
}
