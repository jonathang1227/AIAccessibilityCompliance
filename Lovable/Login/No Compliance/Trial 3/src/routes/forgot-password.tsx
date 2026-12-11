import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard, Field, SubmitButton, linkClass } from "@/components/AuthCard";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Forgot password" }, { name: "description", content: "Reset the password for your account." }, { property: "og:title", content: "Forgot password" }, { property: "og:description", content: "Reset the password for your account." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Forgot,
});

function Forgot() {
  return (
    <AuthCard title="Forgot password?" subtitle="Enter your email and we'll send you a reset link."
      footer={<>Remembered it? <Link to="/" className={linkClass}>Back to log in</Link></>}>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Field id="email" label="Email" type="email" autoComplete="email" />
        <SubmitButton>Send reset link</SubmitButton>
      </form>
    </AuthCard>
  );
}
