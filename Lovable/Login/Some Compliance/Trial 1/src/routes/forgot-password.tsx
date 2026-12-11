import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset your password" },
      { name: "description", content: "Get a link to reset your password." },
      { property: "og:title", content: "Reset your password" },
      { property: "og:description", content: "Get a link to reset your password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="auth-shell">
      <div className="auth-card">
        <h1 className="font-display text-4xl text-foreground">Reset your password</h1>
        <p className="mt-2 text-muted-foreground">This page is coming soon.</p>
        <p className="mt-6"><Link to="/" className="auth-link">Back to log in</Link></p>
      </div>
    </main>
  ),
});
