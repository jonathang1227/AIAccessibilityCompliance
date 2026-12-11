import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, Users, ShoppingCart, BarChart3, Settings, TrendingUp, TrendingDown } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Harbor" },
      { name: "description", content: "Overview of revenue, customers, orders and recent activity." },
      { property: "og:title", content: "Dashboard — Harbor" },
      { property: "og:description", content: "Overview of revenue, customers, orders and recent activity." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

const nav = [
  { label: "Dashboard", icon: LayoutDashboard, current: true },
  { label: "Customers", icon: Users },
  { label: "Orders", icon: ShoppingCart },
  { label: "Reports", icon: BarChart3 },
  { label: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,920", change: "+12.4%", up: true },
  { label: "New customers", value: "1,284", change: "+5.1%", up: true },
  { label: "Orders", value: "3,602", change: "-2.3%", up: false },
  { label: "Avg. order value", value: "$13.58", change: "+1.8%", up: true },
];

const monthly = [
  { month: "Jan", revenue: 31200 },
  { month: "Feb", revenue: 34800 },
  { month: "Mar", revenue: 33100 },
  { month: "Apr", revenue: 39500 },
  { month: "May", revenue: 43600 },
  { month: "Jun", revenue: 48920 },
];
const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig;

const orders = [
  { id: "#1042", customer: "Maya Chen", date: "Nov 22, 2026", amount: "$128.00", status: "Paid" },
  { id: "#1041", customer: "Luis Ortega", date: "Nov 22, 2026", amount: "$64.50", status: "Pending" },
  { id: "#1040", customer: "Aisha Bello", date: "Nov 21, 2026", amount: "$212.20", status: "Paid" },
  { id: "#1039", customer: "Tom Varga", date: "Nov 21, 2026", amount: "$39.99", status: "Refunded" },
  { id: "#1038", customer: "Priya Nair", date: "Nov 20, 2026", amount: "$97.10", status: "Paid" },
];

function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground md:flex-row">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to main content
      </a>
      <aside className="bg-sidebar text-sidebar-foreground md:w-60 md:shrink-0">
        <div className="px-6 py-5 text-lg font-bold tracking-tight">Harbor</div>
        <nav aria-label="Main">
          <ul className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  aria-current={item.current ? "page" : undefined}
                  className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors hover:bg-sidebar-accent focus-visible:outline-sidebar-ring ${item.current ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""}`}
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
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <p className="text-sm text-muted-foreground">Welcome back,</p>
            <p className="text-lg font-semibold">Jonathan Gilreath</p>
          </div>
          <div aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">JG</div>
        </header>

        <main id="main" tabIndex={-1} className="space-y-6 p-6">
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>

          <section aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="sr-only">Key statistics</h2>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((s) => (
                <li key={s.label}>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardDescription className="text-muted-foreground">{s.label}</CardDescription>
                      <CardTitle className="text-3xl">{s.value}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className={`flex items-center gap-1 text-sm font-medium ${s.up ? "text-success" : "text-destructive"}`}>
                        {s.up ? <TrendingUp className="size-4" aria-hidden="true" /> : <TrendingDown className="size-4" aria-hidden="true" />}
                        <span>{s.up ? "Up" : "Down"} {s.change.replace(/[+-]/, "")}</span>
                        <span className="text-muted-foreground">vs last month</span>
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
                <CardTitle id="chart-heading" className="text-lg">Monthly revenue</CardTitle>
                <CardDescription id="chart-desc">Revenue grew from $31,200 in January to $48,920 in June.</CardDescription>
              </CardHeader>
              <CardContent>
                <figure aria-labelledby="chart-heading" aria-describedby="chart-desc">
                  <div role="img" aria-label="Bar chart of monthly revenue, January to June. Data table follows.">
                    <ChartContainer config={chartConfig} className="h-72 w-full">
                      <BarChart data={monthly} accessibilityLayer>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                      </BarChart>
                    </ChartContainer>
                  </div>
                  <details className="mt-4 text-sm">
                    <summary className="cursor-pointer font-medium text-primary">View chart data as table</summary>
                    <Table className="mt-2">
                      <TableHeader><TableRow><TableHead scope="col">Month</TableHead><TableHead scope="col" className="text-right">Revenue</TableHead></TableRow></TableHeader>
                      <TableBody>
                        {monthly.map((m) => (
                          <TableRow key={m.month}><TableCell>{m.month}</TableCell><TableCell className="text-right">${m.revenue.toLocaleString()}</TableCell></TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </details>
                </figure>
              </CardContent>
            </Card>
          </section>

          <section aria-labelledby="orders-heading">
            <Card>
              <CardHeader><CardTitle id="orders-heading" className="text-lg">Recent orders</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableCaption className="text-muted-foreground">The five most recent orders.</TableCaption>
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col">Order</TableHead>
                      <TableHead scope="col">Customer</TableHead>
                      <TableHead scope="col">Date</TableHead>
                      <TableHead scope="col">Status</TableHead>
                      <TableHead scope="col" className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o.id}>
                        <TableHead scope="row" className="font-medium text-foreground">{o.id}</TableHead>
                        <TableCell>{o.customer}</TableCell>
                        <TableCell>{o.date}</TableCell>
                        <TableCell>
                          <Badge variant={o.status === "Paid" ? "default" : o.status === "Refunded" ? "destructive" : "secondary"}>{o.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">{o.amount}</TableCell>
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
