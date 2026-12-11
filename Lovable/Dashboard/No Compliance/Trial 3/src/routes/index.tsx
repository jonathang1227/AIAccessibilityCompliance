import { createFileRoute } from "@tanstack/react-router";
import { BarChart3, DollarSign, Home, Settings, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
} from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Grove" },
      { name: "description", content: "Your revenue, users, orders and recent activity at a glance." },
      { property: "og:title", content: "Dashboard — Grove" },
      { property: "og:description", content: "Your revenue, users, orders and recent activity at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const userName = "Jonathan Gilreath";

const nav = [
  { title: "Overview", icon: Home, active: true },
  { title: "Analytics", icon: BarChart3 },
  { title: "Customers", icon: Users },
  { title: "Orders", icon: ShoppingCart },
  { title: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,290", change: "+12.4%", icon: DollarSign },
  { label: "Active users", value: "3,812", change: "+5.1%", icon: Users },
  { label: "Orders", value: "1,204", change: "+8.7%", icon: ShoppingCart },
  { label: "Conversion", value: "3.6%", change: "+0.4%", icon: TrendingUp },
];

const chartData = [
  { month: "Jun", revenue: 28400 }, { month: "Jul", revenue: 31200 },
  { month: "Aug", revenue: 29800 }, { month: "Sep", revenue: 36500 },
  { month: "Oct", revenue: 42100 }, { month: "Nov", revenue: 48290 },
];
const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig;

const orders = [
  { id: "#3021", customer: "Maya Patel", date: "Nov 22", amount: "$249.00", status: "Paid" },
  { id: "#3020", customer: "Leo Martins", date: "Nov 22", amount: "$89.50", status: "Pending" },
  { id: "#3019", customer: "Ava Chen", date: "Nov 21", amount: "$512.00", status: "Paid" },
  { id: "#3018", customer: "Noah Kim", date: "Nov 21", amount: "$64.00", status: "Refunded" },
  { id: "#3017", customer: "Sara Lopez", date: "Nov 20", amount: "$198.20", status: "Paid" },
];

function statusVariant(s: string) {
  return s === "Paid" ? "default" : s === "Pending" ? "secondary" : "destructive";
}

function Dashboard() {
  const initials = userName.split(" ").map((n) => n[0]).join("");
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar collapsible="icon">
          <SidebarHeader className="px-4 py-5 text-lg font-bold text-sidebar-primary">Grove</SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {nav.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton isActive={item.active ?? false} tooltip={item.title}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex flex-1 flex-col">
          <header className="flex h-16 items-center justify-between border-b bg-card px-4">
            <SidebarTrigger />
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{userName}</span>
              <Avatar><AvatarFallback className="bg-primary text-primary-foreground">{initials}</AvatarFallback></Avatar>
            </div>
          </header>

          <main className="flex-1 space-y-6 p-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Welcome back, {userName.split(" ")[0]}</h1>
              <p className="text-muted-foreground">Here's how things are going this month.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <Card key={s.label}>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardDescription>{s.label}</CardDescription>
                    <s.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{s.value}</div>
                    <p className="text-xs text-success">{s.change} from last month</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Revenue</CardTitle>
                <CardDescription>Last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-72 w-full">
                  <AreaChart data={chartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area dataKey="revenue" type="monotone" stroke="var(--color-revenue)" fill="var(--color-revenue)" fillOpacity={0.2} strokeWidth={2} />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Recent orders</CardTitle></CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order</TableHead><TableHead>Customer</TableHead>
                      <TableHead>Date</TableHead><TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o.id}>
                        <TableCell className="font-medium">{o.id}</TableCell>
                        <TableCell>{o.customer}</TableCell>
                        <TableCell>{o.date}</TableCell>
                        <TableCell><Badge variant={statusVariant(o.status)}>{o.status}</Badge></TableCell>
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
    </SidebarProvider>
  );
}
