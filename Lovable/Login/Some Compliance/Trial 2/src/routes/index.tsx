import { createFileRoute } from "@tanstack/react-router";
import { useId, useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in to your account" },
      { name: "description", content: "Sign in with your email and password, reset a forgotten password, or create a new account." },
      { property: "og:title", content: "Sign in to your account" },
      { property: "og:description", content: "Sign in with your email and password or create a new account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

type Errors = { email?: string; password?: string };

function LoginPage() {
  const id = useId();
  const emailId = `${id}-email`;
  const pwId = `${id}-password`;
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const next: Errors = {};
    if (!email) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter an email address like name@example.com.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (next.email) document.getElementById(emailId)?.focus();
    else if (next.password) document.getElementById(pwId)?.focus();
    else setStatus("Signing in… (sign-in isn't connected yet)");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <a href="#login-form" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to sign-in form
      </a>
      <div className="w-full max-w-md rounded-xl border border-border bg-card p-8 shadow-sm sm:p-10">
        <h1 className="font-display text-4xl font-semibold text-card-foreground">Welcome back</h1>
        <p className="mt-2 text-muted-foreground">Sign in to continue.</p>

        <form id="login-form" noValidate onSubmit={onSubmit} className="mt-8 space-y-6" aria-describedby={`${id}-req`}>
          <p id={`${id}-req`} className="text-sm text-muted-foreground">All fields are required.</p>

          <div className="space-y-2">
            <Label htmlFor={emailId} className="text-base">Email</Label>
            <Input
              id={emailId} name="email" type="email" autoComplete="email" inputMode="email" required
              aria-invalid={!!errors.email} aria-describedby={errors.email ? `${emailId}-err` : undefined}
              className="h-12 text-base"
            />
            {errors.email && <p id={`${emailId}-err`} className="text-sm font-medium text-destructive">{errors.email}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor={pwId} className="text-base">Password</Label>
              <a href="/forgot-password" className="rounded-sm text-sm font-medium text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <Input
                id={pwId} name="password" type={show ? "text" : "password"} autoComplete="current-password" required
                aria-invalid={!!errors.password} aria-describedby={errors.password ? `${pwId}-err` : undefined}
                className="h-12 pr-12 text-base"
              />
              <Button
                type="button" variant="ghost" size="icon"
                className="absolute right-0.5 top-1/2 min-h-11 min-w-11 -translate-y-1/2"
                aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} aria-controls={pwId}
                onClick={() => setShow((v) => !v)}
              >
                {show ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </Button>
            </div>
            {errors.password && <p id={`${pwId}-err`} className="text-sm font-medium text-destructive">{errors.password}</p>}
          </div>

          <Button type="submit" className="h-12 w-full text-base font-semibold">Log in</Button>
          <p role="status" aria-live="polite" className="text-center text-sm text-muted-foreground">{status}</p>
        </form>

        <p className="mt-4 text-center text-muted-foreground">
          Don't have an account?{" "}
          <a href="/signup" className="rounded-sm font-medium text-primary underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Sign up
          </a>
        </p>
      </div>
    </main>
  );
}
