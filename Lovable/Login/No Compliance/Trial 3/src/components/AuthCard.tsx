import type { ReactNode } from "react";

export function AuthCard({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <main className="auth-backdrop flex min-h-screen items-center justify-center px-4 py-12 font-sans">
      <div className="w-full max-w-sm">
        <div className="rounded-2xl border bg-card p-8 shadow-card">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-card-foreground">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">{footer}</p>
      </div>
    </main>
  );
}

export function Field({ id, label, type, autoComplete, extra }: { id: string; label: string; type: string; autoComplete: string; extra?: ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label>
        {extra}
      </div>
      <input id={id} name={id} type={type} required autoComplete={autoComplete}
        className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/30" />
    </div>
  );
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <button type="submit" className="h-11 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
      {children}
    </button>
  );
}

export const linkClass = "font-medium text-primary underline-offset-4 hover:underline";
