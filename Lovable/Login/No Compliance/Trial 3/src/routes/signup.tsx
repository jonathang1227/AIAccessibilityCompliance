import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard, Field, SubmitButton, linkClass } from "@/components/AuthCard";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up" }, { name: "description", content: "Create a new account in seconds." }, { property: "og:title", content: "Sign up" }, { property: "og:description", content: "Create a new account in seconds." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Signup,
});

function Signup() {
  return (
    <AuthCard title="Create an account" subtitle="It only takes a minute."
      footer={<>Already have an account? <Link to="/" className={linkClass}>Log in</Link></>}>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Field id="email" label="Email" type="email" autoComplete="email" />
        <Field id="password" label="Password" type="password" autoComplete="new-password" />
        <SubmitButton>Sign up</SubmitButton>
      </form>
    </AuthCard>
  );
}
