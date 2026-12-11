import { createFileRoute, Link } from "@tanstack/react-router";
import { useId, useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";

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
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Enter a valid email, like name@example.com.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("");
      document.getElementById(next.email ? `${id}-email` : `${id}-password`)?.focus();
      return;
    }
    setStatus("Logging in…");
  }

  return (
    <main className="auth-shell">
      <div className="auth-card">
        <h1 className="font-display text-4xl text-foreground">Welcome back</h1>
        <p className="mt-2 text-muted-foreground">Log in to continue.</p>

        <form className="mt-8 space-y-5" onSubmit={onSubmit} noValidate>
          <div>
            <label htmlFor={`${id}-email`} className="auth-label">Email</label>
            <input
              id={`${id}-email`} type="email" autoComplete="email" required
              value={email} onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? `${id}-email-err` : undefined}
              className="auth-input"
            />
            {errors.email && <p id={`${id}-email-err`} className="auth-error">{errors.email}</p>}
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor={`${id}-password`} className="auth-label">Password</label>
              <Link to="/forgot-password" className="auth-link text-sm">Forgot password?</Link>
            </div>
            <div className="relative">
              <input
                id={`${id}-password`} type={show ? "text" : "password"} autoComplete="current-password" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? `${id}-password-err` : undefined}
                className="auth-input pr-12"
              />
              <button
                type="button" onClick={() => setShow((s) => !s)}
                aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}
                className="auth-icon-btn"
              >
                {show ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
              </button>
            </div>
            {errors.password && <p id={`${id}-password-err`} className="auth-error">{errors.password}</p>}
          </div>

          <button type="submit" className="auth-submit">Log in</button>
          <p role="status" aria-live="polite" className="text-center text-sm text-muted-foreground min-h-5">{status}</p>
        </form>

        <p className="mt-4 text-center text-muted-foreground">
          Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
        </p>
      </div>
    </main>
  );
}
