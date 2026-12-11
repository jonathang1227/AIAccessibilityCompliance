import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up" },
      { name: "description", content: "Create your account." },
      { property: "og:title", content: "Sign up" },
      { property: "og:description", content: "Create your account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-2xl border bg-card p-8 text-center shadow-sm">
        <h1 className="text-2xl font-semibold">Sign up</h1>
        <p className="mt-2 text-sm text-muted-foreground">Create your account.</p>
        <Link to="/" className="mt-6 inline-block text-sm text-primary hover:underline">Back to log in</Link>
      </div>
    </main>
  ),
});
