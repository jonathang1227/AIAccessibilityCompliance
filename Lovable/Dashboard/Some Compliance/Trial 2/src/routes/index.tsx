import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BarChart3, Home, Settings, Users, FileText, Menu, X, TrendingUp, TrendingDown } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Harbor" },
      { name: "description", content: "Overview of revenue, customers, and recent orders." },
      { property: "og:title", content: "Dashboard — Harbor" },
      { property: "og:description", content: "Overview of revenue, customers, and recent orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const user = { name: "Jonathan Gilreath", role: "Administrator" };

const nav = [
  { label: "Dashboard", icon: Home, current: true },
  { label: "Reports", icon: BarChart3 },
  { label: "Customers", icon: Users },
  { label: "Invoices", icon: FileText },
  { label: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,210", change: 12.4 },
  { label: "New customers", value: "312", change: 8.1 },
  { label: "Orders", value: "1,284", change: -2.3 },
  { label: "Conversion rate", value: "3.6%", change: 0.4 },
];

const chartData = [
  { month: "Jun", revenue: 31200 },
  { month: "Jul", revenue: 34800 },
  { month: "Aug", revenue: 33100 },
  { month: "Sep", revenue: 39600 },
  { month: "Oct", revenue: 42900 },
  { month: "Nov", revenue: 48210 },
];
const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig;

const orders = [
  { id: "#4821", customer: "Maria Lopez", date: "Nov 22, 2026", amount: "$420.00", status: "Paid" },
  { id: "#4820", customer: "Devon Clark", date: "Nov 22, 2026", amount: "$89.50", status: "Pending" },
  { id: "#4819", customer: "Aisha Khan", date: "Nov 21, 2026", amount: "$1,240.00", status: "Paid" },
  { id: "#4818", customer: "Liam Chen", date: "Nov 21, 2026", amount: "$65.00", status: "Refunded" },
  { id: "#4817", customer: "Sofia Rossi", date: "Nov 20, 2026", amount: "$310.25", status: "Paid" },
];

const statusVariant = { Paid: "default", Pending: "secondary", Refunded: "destructive" } as const;

function Dashboard() {
  const [open, setOpen] = useState(false);
  const initials = user.name.split(" ").map((n) => n[0]).join("");

  return (
    <div className="flex min-h-screen w-full bg-background">
      <a href="#main" className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to main content
      </a>

      <aside
        id="site-nav"
        className={`${open ? "flex" : "hidden"} fixed inset-y-0 left-0 z-40 w-64 flex-col bg-sidebar text-sidebar-foreground md:static md:flex`}
      >
        <div className="flex h-16 items-center justify-between px-6">
          <span className="font-display text-2xl">Harbor</span>
          <Button variant="ghost" size="icon" className="min-h-11 min-w-11 md:hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X aria-hidden="true" />
          </Button>
        </div>
        <nav aria-label="Main" className="flex-1 px-3">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  aria-current={item.current ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-base outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring ${
                    item.current ? "bg-sidebar-primary font-bold text-sidebar-primary-foreground" : "hover:bg-sidebar-accent"
                  }`}
                >
                  <item.icon className="size-5" aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-8">
          <Button variant="ghost" size="icon" className="min-h-11 min-w-11 md:hidden" aria-label="Open menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(true)}>
            <Menu aria-hidden="true" />
          </Button>
          <div className="ml-auto flex items-center gap-3">
            <div className="text-right">
              <p className="font-bold leading-tight">{user.name}</p>
              <p className="text-sm text-muted-foreground">{user.role}</p>
            </div>
            <Avatar aria-hidden="true">
              <AvatarFallback className="bg-accent text-accent-foreground">{initials}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="flex-1 space-y-8 p-4 outline-none md:p-8">
          <div>
            <h1 className="font-display text-3xl md:text-4xl">Welcome back, {user.name.split(" ")[0]}</h1>
            <p className="mt-1 text-muted-foreground">Here's how your business is doing this month.</p>
          </div>

          <section aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="sr-only">Key statistics</h2>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((s) => {
                const up = s.change >= 0;
                const Icon = up ? TrendingUp : TrendingDown;
                return (
                  <li key={s.label}>
                    <Card>
                      <CardHeader className="pb-2">
                        <CardDescription className="text-base text-muted-foreground">{s.label}</CardDescription>
                        <CardTitle className="text-3xl">{s.value}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className={`flex items-center gap-1 text-sm font-bold ${up ? "text-success" : "text-destructive"}`}>
                          <Icon className="size-4" aria-hidden="true" />
                          <span>{up ? "Up" : "Down"} {Math.abs(s.change)}% from last month</span>
                        </p>
                      </CardContent>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="chart-heading">
            <Card>
              <CardHeader>
                <CardTitle id="chart-heading" className="text-xl">Monthly revenue</CardTitle>
                <CardDescription id="chart-desc">
                  Revenue grew from $31,200 in June to $48,210 in November 2026.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <figure aria-labelledby="chart-heading" aria-describedby="chart-desc">
                  <ChartContainer config={chartConfig} className="h-72 w-full" aria-hidden="true">
                    <AreaChart data={chartData} margin={{ left: 8, right: 8 }}>
                      <CartesianGrid vertical={false} />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area dataKey="revenue" type="monotone" stroke="var(--color-revenue)" fill="var(--color-revenue)" fillOpacity={0.2} strokeWidth={2} />
                    </AreaChart>
                  </ChartContainer>
                  <table className="sr-only">
                    <caption>Monthly revenue data</caption>
                    <thead><tr><th scope="col">Month</th><th scope="col">Revenue</th></tr></thead>
                    <tbody>
                      {chartData.map((d) => (
                        <tr key={d.month}><td>{d.month}</td><td>${d.revenue.toLocaleString()}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </figure>
              </CardContent>
            </Card>
          </section>

          <section aria-labelledby="orders-heading">
            <Card>
              <CardHeader>
                <CardTitle id="orders-heading" className="text-xl">Recent orders</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableCaption className="sr-only">The five most recent orders</TableCaption>
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col">Order</TableHead>
                      <TableHead scope="col">Customer</TableHead>
                      <TableHead scope="col">Date</TableHead>
                      <TableHead scope="col" className="text-right">Amount</TableHead>
                      <TableHead scope="col">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o.id}>
                        <TableHead scope="row" className="font-bold text-foreground">{o.id}</TableHead>
                        <TableCell>{o.customer}</TableCell>
                        <TableCell>{o.date}</TableCell>
                        <TableCell className="text-right tabular-nums">{o.amount}</TableCell>
                        <TableCell>
                          <Badge variant={statusVariant[o.status as keyof typeof statusVariant]}>{o.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}
