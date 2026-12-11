import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up" },
      { name: "description", content: "Create a new account." },
      { property: "og:title", content: "Sign up" },
      { property: "og:description", content: "Create a new account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="auth-bg flex min-h-screen items-center justify-center px-4">
      <form onSubmit={(e) => e.preventDefault()} className="auth-card w-full max-w-sm space-y-5 p-8">
        <h1 className="font-display text-center text-3xl text-foreground">Create account</h1>
        <input type="email" required placeholder="Email" className="auth-input" />
        <input type="password" required placeholder="Password" className="auth-input" />
        <button type="submit" className="auth-button">Sign up</button>
        <p className="text-center text-sm text-muted-foreground">
          Already have an account? <Link to="/" className="font-medium text-primary hover:underline">Log in</Link>
        </p>
      </form>
    </main>
  ),
});
