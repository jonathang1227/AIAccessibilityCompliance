import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { LayoutDashboard, ShoppingBag, Package, Users, Settings, DollarSign, ShoppingCart, UserPlus, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard · Storefront" },
      { name: "description", content: "Accessible sales dashboard with revenue, orders, and recent activity." },
      { property: "og:title", content: "Dashboard · Storefront" },
      { property: "og:description", content: "Accessible sales dashboard with revenue, orders, and recent activity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const nav = [
  { label: "Dashboard", icon: LayoutDashboard, current: true },
  { label: "Orders", icon: ShoppingBag },
  { label: "Products", icon: Package },
  { label: "Customers", icon: Users },
  { label: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,920", change: "+12.4%", icon: DollarSign },
  { label: "Orders", value: "1,284", change: "+8.1%", icon: ShoppingCart },
  { label: "New customers", value: "342", change: "+5.6%", icon: UserPlus },
  { label: "Conversion rate", value: "3.2%", change: "+0.4 pts", icon: TrendingUp },
];

const monthly = [
  { month: "Jun", revenue: 31200 },
  { month: "Jul", revenue: 35800 },
  { month: "Aug", revenue: 33400 },
  { month: "Sep", revenue: 40100 },
  { month: "Oct", revenue: 43500 },
  { month: "Nov", revenue: 48920 },
];

const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig;

const orders = [
  { id: "#10482", customer: "Maria Lopez", date: "Nov 22, 2026", total: "$129.00", status: "Shipped" },
  { id: "#10481", customer: "Daniel Kim", date: "Nov 22, 2026", total: "$64.50", status: "Processing" },
  { id: "#10480", customer: "Aisha Bello", date: "Nov 21, 2026", total: "$212.75", status: "Delivered" },
  { id: "#10479", customer: "Tom Becker", date: "Nov 21, 2026", total: "$38.00", status: "Refunded" },
  { id: "#10478", customer: "Priya Shah", date: "Nov 20, 2026", total: "$97.20", status: "Delivered" },
];

const statusVariant = (s: string) =>
  s === "Refunded" ? "destructive" : s === "Processing" ? "secondary" : s === "Shipped" ? "outline" : "default";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

function Dashboard() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground md:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to main content
      </a>
      <aside className="bg-sidebar text-sidebar-foreground md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">
        <div className="flex items-center gap-2 px-6 py-5 text-lg font-bold">
          <ShoppingBag aria-hidden="true" className="size-6 text-sidebar-primary" />
          Storefront
        </div>
        <nav aria-label="Main">
          <ul className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  aria-current={item.current ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-sidebar-ring ${
                    item.current ? "bg-sidebar-primary text-sidebar-primary-foreground" : "hover:bg-sidebar-accent"
                  }`}
                >
                  <item.icon aria-hidden="true" className="size-5" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <p className="text-lg font-semibold">Jonathan Gilreath</p>
          </div>
          <Avatar className="size-11">
            <AvatarFallback className="bg-primary font-semibold text-primary-foreground">
              <span aria-hidden="true">JG</span>
              <span className="sr-only">Jonathan Gilreath's profile</span>
            </AvatarFallback>
          </Avatar>
        </header>

        <main id="main" tabIndex={-1} className="space-y-8 px-6 py-8 focus:outline-none">
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>

          <section aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="sr-only">Key stats for November</h2>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((s) => (
                <li key={s.label}>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
                      <s.icon aria-hidden="true" className="size-5 text-primary" />
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold">{s.value}</p>
                      <p className="mt-1 text-sm font-medium text-success">
                        {s.change} <span className="text-muted-foreground">vs. last month</span>
                      </p>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="chart-heading">
            <Card>
              <CardHeader>
                <CardTitle id="chart-heading" className="text-xl">
                  <h2>Monthly revenue</h2>
                </CardTitle>
                <CardDescription id="chart-desc">
                  Revenue grew from {usd(31200)} in June to {usd(48920)} in November.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <figure aria-labelledby="chart-heading" aria-describedby="chart-desc">
                  <div aria-hidden="true">
                    <ChartContainer config={chartConfig} className="h-72 w-full">
                      <BarChart data={monthly} margin={{ left: 8 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={6} />
                      </BarChart>
                    </ChartContainer>
                  </div>
                  <table className="sr-only">
                    <caption>Monthly revenue, June to November</caption>
                    <thead><tr><th scope="col">Month</th><th scope="col">Revenue</th></tr></thead>
                    <tbody>
                      {monthly.map((m) => (
                        <tr key={m.month}><th scope="row">{m.month}</th><td>{usd(m.revenue)}</td></tr>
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
                <CardTitle className="text-xl"><h2 id="orders-heading">Recent orders</h2></CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableCaption className="sr-only">The five most recent orders</TableCaption>
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col">Order</TableHead>
                      <TableHead scope="col">Customer</TableHead>
                      <TableHead scope="col">Date</TableHead>
                      <TableHead scope="col">Status</TableHead>
                      <TableHead scope="col" className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o.id}>
                        <TableHead scope="row" className="font-medium text-foreground">{o.id}</TableHead>
                        <TableCell>{o.customer}</TableCell>
                        <TableCell>{o.date}</TableCell>
                        <TableCell><Badge variant={statusVariant(o.status)}>{o.status}</Badge></TableCell>
                        <TableCell className="text-right">{o.total}</TableCell>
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
