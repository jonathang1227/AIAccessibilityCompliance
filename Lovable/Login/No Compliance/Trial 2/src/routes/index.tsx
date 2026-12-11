import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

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

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <form
        onSubmit={(e) => { e.preventDefault(); setMsg(`Welcome back, ${email}!`); }}
        className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-sm"
      >
        <h1 className="text-2xl font-semibold text-card-foreground">Log in</h1>
        <p className="mt-1 text-sm text-muted-foreground">Enter your details to continue.</p>
        <label className="mt-6 block text-sm font-medium" htmlFor="email">Email</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" placeholder="you@example.com" />
        <div className="mt-4 flex items-center justify-between">
          <label className="text-sm font-medium" htmlFor="password">Password</label>
          <Link to="/forgot-password" className="text-sm text-primary underline-offset-4 hover:underline">Forgot password?</Link>
        </div>
        <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
        <button type="submit" className="mt-6 w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Log in</button>
        {msg && <p className="mt-3 text-center text-sm text-muted-foreground">{msg}</p>}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don't have an account? <Link to="/signup" className="font-medium text-primary hover:underline">Sign up</Link>
        </p>
      </form>
    </main>
  );
}
