import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create an account" },
      { name: "description", content: "Create an account page." },
      { property: "og:title", content: "Create an account" },
      { property: "og:description", content: "Create an account page." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold text-foreground">Create an account</h1>
        <p className="mt-2 text-muted-foreground">This page is coming soon.</p>
        <Link to="/" className="mt-6 inline-block font-semibold text-primary underline underline-offset-4 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring">Back to log in</Link>
      </div>
    </main>
  ),
});
