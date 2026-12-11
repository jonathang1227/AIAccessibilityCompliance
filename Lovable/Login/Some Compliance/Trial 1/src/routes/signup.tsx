import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create an account" },
      { name: "description", content: "Sign up for a new account." },
      { property: "og:title", content: "Create an account" },
      { property: "og:description", content: "Sign up for a new account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="auth-shell">
      <div className="auth-card">
        <h1 className="font-display text-4xl text-foreground">Create an account</h1>
        <p className="mt-2 text-muted-foreground">This page is coming soon.</p>
        <p className="mt-6"><Link to="/" className="auth-link">Back to log in</Link></p>
      </div>
    </main>
  ),
});
