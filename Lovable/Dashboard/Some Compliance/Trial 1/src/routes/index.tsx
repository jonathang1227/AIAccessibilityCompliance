import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, BarChart3, Users, Settings, FileText, TrendingUp, TrendingDown } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Overview" },
      { name: "description", content: "See revenue, customers, orders and recent activity at a glance." },
      { property: "og:title", content: "Dashboard — Overview" },
      { property: "og:description", content: "See revenue, customers, orders and recent activity at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const user = { name: "Maya Thompson", role: "Store manager" };

const nav = [
  { label: "Overview", icon: LayoutDashboard, current: true },
  { label: "Reports", icon: BarChart3 },
  { label: "Customers", icon: Users },
  { label: "Invoices", icon: FileText },
  { label: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,920", change: "+12.4%", up: true },
  { label: "New customers", value: "1,284", change: "+5.1%", up: true },
  { label: "Orders", value: "3,602", change: "-2.3%", up: false },
  { label: "Avg. order value", value: "$13.58", change: "+1.8%", up: true },
];

const chartData = [
  { month: "Jun", revenue: 31200 }, { month: "Jul", revenue: 34800 },
  { month: "Aug", revenue: 33100 }, { month: "Sep", revenue: 39400 },
  { month: "Oct", revenue: 43600 }, { month: "Nov", revenue: 48920 },
];
const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig;

const orders = [
  { id: "#1048", customer: "Liam Carter", date: "Nov 22, 2026", amount: "$124.00", status: "Paid" },
  { id: "#1047", customer: "Sofia Alvarez", date: "Nov 22, 2026", amount: "$89.50", status: "Pending" },
  { id: "#1046", customer: "Noah Kim", date: "Nov 21, 2026", amount: "$312.20", status: "Paid" },
  { id: "#1045", customer: "Ava Patel", date: "Nov 21, 2026", amount: "$45.00", status: "Refunded" },
  { id: "#1044", customer: "Ethan Brooks", date: "Nov 20, 2026", amount: "$178.90", status: "Paid" },
];

const statusVariant = { Paid: "default", Pending: "secondary", Refunded: "destructive" } as const;

function Dashboard() {
  return (
    <div className="min-h-screen md:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to main content
      </a>
      <aside className="bg-sidebar text-sidebar-foreground md:w-64 md:shrink-0">
        <div className="p-6 font-display text-2xl">Ledgerly</div>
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
        <header className="flex items-center justify-between border-b px-6 py-4">
          <p className="text-sm text-muted-foreground">Sunday, November 22</p>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.role}</p>
            </div>
            <Avatar>
              <AvatarFallback className="bg-accent text-accent-foreground" aria-hidden="true">MT</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main id="main" tabIndex={-1} className="space-y-6 p-6">
          <h1 className="text-3xl">Welcome back, {user.name.split(" ")[0]}</h1>

          <section aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="sr-only">Key stats</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <li key={s.label}>
                  <Card>
                    <CardHeader className="pb-2">
                      <CardDescription>{s.label}</CardDescription>
                      <CardTitle className="text-3xl">{s.value}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className={`flex items-center gap-1 text-sm font-medium ${s.up ? "text-success" : "text-destructive"}`}>
                        {s.up ? <TrendingUp className="size-4" aria-hidden="true" /> : <TrendingDown className="size-4" aria-hidden="true" />}
                        <span>{s.up ? "Up" : "Down"} {s.change.replace(/[+-]/, "")}</span>
                        <span className="font-normal text-muted-foreground">vs last month</span>
                      </p>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </section>

          <Card>
            <CardHeader>
              <CardTitle><h2 id="chart-heading" className="text-xl">Monthly revenue</h2></CardTitle>
              <CardDescription id="chart-desc">
                Revenue grew from $31,200 in June to $48,920 in November.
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
                    <Area dataKey="revenue" type="monotone" fill="var(--color-revenue)" fillOpacity={0.2} stroke="var(--color-revenue)" strokeWidth={2} />
                  </AreaChart>
                </ChartContainer>
                <table className="sr-only">
                  <caption>Monthly revenue data</caption>
                  <thead><tr><th scope="col">Month</th><th scope="col">Revenue</th></tr></thead>
                  <tbody>{chartData.map((d) => <tr key={d.month}><td>{d.month}</td><td>${d.revenue.toLocaleString()}</td></tr>)}</tbody>
                </table>
              </figure>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle><h2 className="text-xl">Recent orders</h2></CardTitle>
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
                    <TableHead scope="col" className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell className="font-medium">{o.id}</TableCell>
                      <TableCell>{o.customer}</TableCell>
                      <TableCell>{o.date}</TableCell>
                      <TableCell><Badge variant={statusVariant[o.status as keyof typeof statusVariant]}>{o.status}</Badge></TableCell>
                      <TableCell className="text-right">{o.amount}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
