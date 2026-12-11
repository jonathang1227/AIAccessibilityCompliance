import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset password" },
      { name: "description", content: "Get a link to reset your password." },
      { property: "og:title", content: "Reset password" },
      { property: "og:description", content: "Get a link to reset your password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="auth-bg flex min-h-screen items-center justify-center px-4">
      <form onSubmit={(e) => e.preventDefault()} className="auth-card w-full max-w-sm space-y-5 p-8">
        <h1 className="font-display text-center text-3xl text-foreground">Reset password</h1>
        <p className="text-center text-sm text-muted-foreground">Enter your email and we'll send you a reset link.</p>
        <input type="email" required placeholder="Email" className="auth-input" />
        <button type="submit" className="auth-button">Send reset link</button>
        <p className="text-center text-sm"><Link to="/" className="text-primary hover:underline">Back to log in</Link></p>
      </form>
    </main>
  ),
});
