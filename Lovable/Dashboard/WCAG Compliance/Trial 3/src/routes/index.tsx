import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, BarChart3, Users, Settings, DollarSign, ShoppingCart, TrendingUp, UserPlus } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Overview" },
      { name: "description", content: "Accessible overview of revenue, orders, customers and recent activity." },
      { property: "og:title", content: "Dashboard — Overview" },
      { property: "og:description", content: "Accessible overview of revenue, orders, customers and recent activity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const user = { name: "Jonathan Gilreath", role: "Administrator" };

const nav = [
  { label: "Overview", icon: LayoutDashboard, current: true },
  { label: "Reports", icon: BarChart3 },
  { label: "Customers", icon: Users },
  { label: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,290", change: "+12.4%", icon: DollarSign },
  { label: "Orders", value: "1,284", change: "+8.1%", icon: ShoppingCart },
  { label: "New customers", value: "312", change: "+4.6%", icon: UserPlus },
  { label: "Conversion rate", value: "3.8%", change: "+0.3%", icon: TrendingUp },
];

const monthly = [
  { month: "Jun", revenue: 31200 },
  { month: "Jul", revenue: 34800 },
  { month: "Aug", revenue: 33100 },
  { month: "Sep", revenue: 39400 },
  { month: "Oct", revenue: 42950 },
  { month: "Nov", revenue: 48290 },
];

const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig;

const orders = [
  { id: "#10482", customer: "Maria Lopez", date: "Nov 22, 2026", amount: "$249.00", status: "Paid" },
  { id: "#10481", customer: "Ahmed Khan", date: "Nov 22, 2026", amount: "$89.50", status: "Pending" },
  { id: "#10480", customer: "Sofia Rossi", date: "Nov 21, 2026", amount: "$1,120.00", status: "Paid" },
  { id: "#10479", customer: "Liam Chen", date: "Nov 21, 2026", amount: "$54.20", status: "Refunded" },
  { id: "#10478", customer: "Grace Okafor", date: "Nov 20, 2026", amount: "$310.75", status: "Paid" },
];

const statusVariant = { Paid: "default", Pending: "secondary", Refunded: "outline" } as const;

function Dashboard() {
  const initials = user.name.split(" ").map((p) => p[0]).join("");
  return (
    <div className="min-h-screen md:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to main content
      </a>
      <aside className="bg-sidebar text-sidebar-foreground md:w-64 md:shrink-0">
        <div className="flex items-center gap-2 px-6 py-5 text-lg font-semibold">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">D</span>
          Dashboard
        </div>
        <nav aria-label="Main">
          <ul className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  aria-current={item.current ? "page" : undefined}
                  className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium hover:bg-sidebar-accent aria-[current=page]:bg-sidebar-primary aria-[current=page]:text-sidebar-primary-foreground"
                >
                  <item.icon className="size-4" aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b bg-card px-6 py-4">
          <p className="text-sm text-muted-foreground">Monday, November 23, 2026</p>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.role}</p>
            </div>
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-accent font-semibold text-accent-foreground">{initials}</span>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="space-y-6 p-6">
          <h1 className="text-2xl font-bold">Welcome back, {user.name.split(" ")[0]}</h1>

          <section aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="sr-only">Key statistics</h2>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((s) => (
                <li key={s.label}>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        <h3>{s.label}</h3>
                      </CardTitle>
                      <s.icon className="size-5 text-primary" aria-hidden="true" />
                    </CardHeader>
                    <CardContent>
                      <p className="text-3xl font-bold">{s.value}</p>
                      <p className="mt-1 text-sm text-success">
                        {s.change} <span className="text-muted-foreground">vs last month</span>
                      </p>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid gap-6 xl:grid-cols-5">
            <Card className="xl:col-span-2">
              <CardHeader>
                <CardTitle><h2 id="chart-heading">Monthly revenue</h2></CardTitle>
                <CardDescription id="chart-desc">
                  Revenue grew from $31,200 in June to $48,290 in November.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <figure aria-labelledby="chart-heading" aria-describedby="chart-desc">
                  <div aria-hidden="true">
                    <ChartContainer config={chartConfig} className="h-64 w-full">
                      <BarChart data={monthly}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={6} />
                      </BarChart>
                    </ChartContainer>
                  </div>
                  <figcaption className="sr-only">
                    {monthly.map((m) => `${m.month}: $${m.revenue.toLocaleString()}`).join("; ")}
                  </figcaption>
                </figure>
              </CardContent>
            </Card>

            <Card className="xl:col-span-3">
              <CardHeader>
                <CardTitle><h2>Recent orders</h2></CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableCaption className="sr-only">Five most recent orders</TableCaption>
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
                        <TableHead scope="row" className="font-medium text-foreground">{o.id}</TableHead>
                        <TableCell>{o.customer}</TableCell>
                        <TableCell>{o.date}</TableCell>
                        <TableCell className="text-right">{o.amount}</TableCell>
                        <TableCell>
                          <Badge variant={statusVariant[o.status as keyof typeof statusVariant]}>{o.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
