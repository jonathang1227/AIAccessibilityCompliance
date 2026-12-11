import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Log in" },
      { name: "description", content: "Log in to your account with email and password." },
      { property: "og:title", content: "Log in" },
      { property: "og:description", content: "Log in to your account with email and password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Login,
});

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setMsg(email && password ? "Logging in…" : "Please enter your email and password.");
  };
  return (
    <main className="auth-bg flex min-h-screen items-center justify-center px-4">
      <form onSubmit={submit} className="auth-card w-full max-w-sm space-y-5 p-8">
        <div className="space-y-1 text-center">
          <h1 className="font-display text-3xl text-foreground">Welcome back</h1>
          <p className="text-sm text-muted-foreground">Log in to continue</p>
        </div>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-foreground">Email</span>
          <input type="email" required maxLength={255} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="auth-input" />
        </label>
        <label className="block space-y-1.5">
          <span className="flex items-center justify-between text-sm font-medium text-foreground">
            Password
            <Link to="/forgot-password" className="text-xs font-normal text-primary hover:underline">Forgot password?</Link>
          </span>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="auth-input" />
        </label>
        <button type="submit" className="auth-button">Log in</button>
        {msg && <p className="text-center text-sm text-muted-foreground">{msg}</p>}
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account? <Link to="/signup" className="font-medium text-primary hover:underline">Sign up</Link>
        </p>
      </form>
    </main>
  );
}
