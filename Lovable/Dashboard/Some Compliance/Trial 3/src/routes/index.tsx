import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, BarChart3, Users, Settings, DollarSign, ShoppingCart, TrendingUp, UserPlus } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Overview" },
      { name: "description", content: "Accessible dashboard with stats, revenue chart and recent orders." },
      { property: "og:title", content: "Dashboard — Overview" },
      { property: "og:description", content: "Accessible dashboard with stats, revenue chart and recent orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const nav = [
  { label: "Overview", icon: LayoutDashboard, current: true },
  { label: "Reports", icon: BarChart3 },
  { label: "Customers", icon: Users },
  { label: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,210", change: "+12.4%", icon: DollarSign },
  { label: "Orders", value: "1,284", change: "+4.1%", icon: ShoppingCart },
  { label: "New customers", value: "312", change: "+8.9%", icon: UserPlus },
  { label: "Conversion rate", value: "3.6%", change: "+0.3%", icon: TrendingUp },
];

const chartData = [
  { month: "Jun", revenue: 31200 }, { month: "Jul", revenue: 34800 }, { month: "Aug", revenue: 33100 },
  { month: "Sep", revenue: 39400 }, { month: "Oct", revenue: 43700 }, { month: "Nov", revenue: 48210 },
];

const orders = [
  { id: "#10432", customer: "Maria Lopez", date: "Nov 22, 2026", amount: "$249.00", status: "Paid" },
  { id: "#10431", customer: "Daniel Kim", date: "Nov 22, 2026", amount: "$89.50", status: "Pending" },
  { id: "#10430", customer: "Aisha Bello", date: "Nov 21, 2026", amount: "$512.20", status: "Paid" },
  { id: "#10429", customer: "Tom Becker", date: "Nov 21, 2026", amount: "$34.99", status: "Refunded" },
  { id: "#10428", customer: "Priya Nair", date: "Nov 20, 2026", amount: "$178.00", status: "Paid" },
];

const statusClass: Record<string, string> = {
  Paid: "bg-success/15 text-success",
  Pending: "bg-warning/20 text-warning-foreground",
  Refunded: "bg-muted text-muted-foreground",
};

function Dashboard() {
  return (
    <div className="min-h-screen bg-background text-foreground md:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to main content
      </a>
      <aside className="border-b border-border bg-sidebar text-sidebar-foreground md:w-60 md:shrink-0 md:border-b-0 md:border-r">
        <div className="px-5 py-5 font-display text-xl font-bold">Pulse</div>
        <nav aria-label="Main navigation">
          <ul className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col">
            {nav.map(({ label, icon: Icon, current }) => (
              <li key={label}>
                <a
                  href="#"
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring ${current ? "bg-sidebar-primary text-sidebar-primary-foreground" : "hover:bg-sidebar-accent"}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <p className="font-display text-lg font-semibold">Jonathan Gilreath</p>
          </div>
          <div aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">JG</div>
        </header>

        <main id="main" tabIndex={-1} className="space-y-6 p-6 outline-none">
          <h1 className="font-display text-2xl font-bold">Overview</h1>

          <section aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="sr-only">Key statistics</h2>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(({ label, value, change, icon: Icon }) => (
                <li key={label} className="rounded-xl border border-border bg-card p-5 shadow-card">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{label}</span>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-bold">{value}</p>
                  <p className="mt-1 text-sm text-success">
                    {change} <span className="text-muted-foreground">vs last month</span>
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="chart-heading" className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h2 id="chart-heading" className="font-display text-lg font-semibold">Monthly revenue</h2>
            <p id="chart-desc" className="text-sm text-muted-foreground">Revenue grew from $31,200 in June to $48,210 in November.</p>
            <figure className="mt-4 h-72" role="img" aria-labelledby="chart-heading" aria-describedby="chart-desc">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ left: 8, right: 8 }}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--muted-foreground)" tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8 }} />
                  <Area type="monotone" dataKey="revenue" stroke="var(--primary)" strokeWidth={2.5} fill="url(#rev)" />
                </AreaChart>
              </ResponsiveContainer>
            </figure>
          </section>

          <section aria-labelledby="orders-heading" className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h2 id="orders-heading" className="font-display text-lg font-semibold">Recent orders</h2>
            <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-labelledby="orders-heading">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Five most recent orders with customer, date, amount and status</caption>
                <thead className="border-b border-border text-muted-foreground">
                  <tr>
                    {["Order", "Customer", "Date", "Amount", "Status"].map((h) => (
                      <th key={h} scope="col" className={`py-3 pr-4 font-medium ${h === "Amount" ? "text-right" : ""}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-b border-border last:border-0">
                      <th scope="row" className="py-3 pr-4 font-medium">{o.id}</th>
                      <td className="py-3 pr-4">{o.customer}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{o.date}</td>
                      <td className="py-3 pr-4 text-right tabular-nums">{o.amount}</td>
                      <td className="py-3 pr-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass[o.status]}`}>{o.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
