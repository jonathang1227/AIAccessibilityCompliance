import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthCard, Field, SubmitButton, linkClass } from "@/components/AuthCard";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Log in" }, { name: "description", content: "Log in to your account with your email and password." }, { property: "og:title", content: "Log in" }, { property: "og:description", content: "Log in to your account with your email and password." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Login,
});

function Login() {
  return (
    <AuthCard title="Welcome back" subtitle="Log in to continue."
      footer={<>Don't have an account? <Link to="/signup" className={linkClass}>Sign up</Link></>}>
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Field id="email" label="Email" type="email" autoComplete="email" />
        <Field id="password" label="Password" type="password" autoComplete="current-password"
          extra={<Link to="/forgot-password" className={"text-xs " + linkClass}>Forgot password?</Link>} />
        <SubmitButton>Log in</SubmitButton>
      </form>
    </AuthCard>
  );
}
