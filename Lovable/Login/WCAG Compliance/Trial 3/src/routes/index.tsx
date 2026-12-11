import { createFileRoute, Link } from "@tanstack/react-router";
import { useId, useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Log in — Welcome back" },
      { name: "description", content: "Log in to your account with your email and password." },
      { property: "og:title", content: "Log in — Welcome back" },
      { property: "og:description", content: "Log in to your account with your email and password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

type Errors = { email?: string; password?: string };

function LoginPage() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [showPw, setShowPw] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    const next: Errors = {};
    if (!email) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address, like name@example.com.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (next.email || next.password) {
      setStatus("");
      const first = next.email ? `${id}-email` : `${id}-password`;
      document.getElementById(first)?.focus();
      return;
    }
    setStatus("Logging you in…");
  }

  const field = "w-full rounded-md border-2 border-input bg-background px-3 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-4 focus-visible:ring-ring aria-[invalid=true]:border-destructive";
  const link = "font-semibold text-primary underline underline-offset-4 rounded-sm hover:no-underline focus:outline-none focus-visible:ring-4 focus-visible:ring-ring";

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-card-foreground">Log in</h1>
        <p className="mt-2 text-muted-foreground">Welcome back. Fields marked * are required.</p>

        <form noValidate onSubmit={onSubmit} className="mt-8 space-y-6" aria-describedby={`${id}-status`}>
          <div>
            <label htmlFor={`${id}-email`} className="mb-2 block font-medium text-card-foreground">
              Email address <span aria-hidden="true">*</span>
            </label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" required
              aria-required="true" aria-invalid={!!errors.email}
              aria-describedby={errors.email ? `${id}-email-err` : undefined} className={field} />
            {errors.email && <p id={`${id}-email-err`} className="mt-2 text-sm font-medium text-destructive">Error: {errors.email}</p>}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor={`${id}-password`} className="font-medium text-card-foreground">
                Password <span aria-hidden="true">*</span>
              </label>
              <Link to="/forgot-password" className={`text-sm ${link}`}>Forgot password?</Link>
            </div>
            <div className="relative">
              <input id={`${id}-password`} name="password" type={showPw ? "text" : "password"}
                autoComplete="current-password" required aria-required="true" aria-invalid={!!errors.password}
                aria-describedby={errors.password ? `${id}-pw-err` : undefined} className={`${field} pr-20`} />
              <button type="button" onClick={() => setShowPw((s) => !s)} aria-pressed={showPw}
                aria-controls={`${id}-password`}
                className="absolute inset-y-1 right-1 min-w-16 rounded-md px-3 text-sm font-semibold text-primary hover:bg-accent focus:outline-none focus-visible:ring-4 focus-visible:ring-ring">
                {showPw ? "Hide" : "Show"}<span className="sr-only"> password</span>
              </button>
            </div>
            {errors.password && <p id={`${id}-pw-err`} className="mt-2 text-sm font-medium text-destructive">Error: {errors.password}</p>}
          </div>

          <button type="submit"
            className="min-h-12 w-full rounded-md bg-primary px-4 py-3 text-base font-semibold text-primary-foreground hover:bg-primary/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2">
            Log in
          </button>
          <p id={`${id}-status`} role="status" aria-live="polite" className="text-center text-sm text-muted-foreground">{status}</p>
        </form>

        <p className="mt-4 text-center text-card-foreground">
          Don't have an account? <Link to="/signup" className={link}>Sign up</Link>
        </p>
      </div>
    </main>
  );
}
