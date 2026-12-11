import { createFileRoute } from "@tanstack/react-router";
import { useId, useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Log in" },
      { name: "description", content: "Log in to your account with your email and password." },
      { property: "og:title", content: "Log in" },
      { property: "og:description", content: "Log in to your account with your email and password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

type Errors = { email?: string; password?: string };

function Login() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    const next: Errors = {};
    if (!email) next.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter an email address like name@example.com.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (next.email) document.getElementById(`${id}-email`)?.focus();
    else if (next.password) document.getElementById(`${id}-password`)?.focus();
    else setStatus("Logging in…");
  }

  const field = "mt-2 block w-full rounded-md border-2 border-input bg-background px-3 py-2.5 text-base text-foreground focus:outline-none focus-visible:ring-4 focus-visible:ring-ring aria-[invalid=true]:border-destructive";
  const link = "font-semibold text-primary underline underline-offset-4 hover:no-underline focus:outline-none focus-visible:ring-4 focus-visible:ring-ring rounded-sm";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-card-foreground">Log in</h1>
        <p className="mt-2 text-muted-foreground">Welcome back. Enter your details to continue.</p>

        <form noValidate onSubmit={onSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor={`${id}-email`} className="block font-medium text-card-foreground">Email</label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" required
              aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-err` : undefined} className={field} />
            {errors.email && <p id={`${id}-email-err`} className="mt-2 text-sm font-medium text-destructive">{errors.email}</p>}
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor={`${id}-password`} className="block font-medium text-card-foreground">Password</label>
              <a href="#forgot-password" className={`text-sm ${link}`}>Forgot password?</a>
            </div>
            <input id={`${id}-password`} name="password" type="password" autoComplete="current-password" required
              aria-invalid={!!errors.password} aria-describedby={errors.password ? `${id}-password-err` : undefined} className={field} />
            {errors.password && <p id={`${id}-password-err`} className="mt-2 text-sm font-medium text-destructive">{errors.password}</p>}
          </div>
          <button type="submit" className="min-h-11 w-full rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground hover:bg-primary/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2">
            Log in
          </button>
          <p role="status" aria-live="polite" className="text-center text-sm text-muted-foreground">{status}</p>
        </form>

        <p className="mt-4 text-center text-card-foreground">
          Don't have an account? <a href="#sign-up" className={link}>Sign up</a>
        </p>
      </div>
    </main>
  );
}
