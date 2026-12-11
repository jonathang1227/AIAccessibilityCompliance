import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, Users, ShoppingCart, BarChart3, Settings, DollarSign, TrendingUp, Activity } from "lucide-react";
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
      { title: "Dashboard — Harbor" },
      { name: "description", content: "Revenue, customers and recent orders at a glance." },
      { property: "og:title", content: "Dashboard — Harbor" },
      { property: "og:description", content: "Revenue, customers and recent orders at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const nav = [
  { title: "Overview", icon: LayoutDashboard, active: true },
  { title: "Customers", icon: Users },
  { title: "Orders", icon: ShoppingCart },
  { title: "Reports", icon: BarChart3 },
  { title: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,290", change: "+12.4%", icon: DollarSign },
  { label: "Customers", value: "2,318", change: "+5.1%", icon: Users },
  { label: "Orders", value: "1,042", change: "+8.7%", icon: ShoppingCart },
  { label: "Conversion", value: "3.6%", change: "+0.4%", icon: TrendingUp },
];

const chartData = [
  { month: "Jun", revenue: 28400 }, { month: "Jul", revenue: 31200 }, { month: "Aug", revenue: 29800 },
  { month: "Sep", revenue: 36100 }, { month: "Oct", revenue: 42900 }, { month: "Nov", revenue: 48290 },
];
const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig;

const orders = [
  { id: "#3201", customer: "Maya Patel", date: "Nov 22", amount: "$240.00", status: "Paid" },
  { id: "#3200", customer: "Leo Okafor", date: "Nov 22", amount: "$89.50", status: "Pending" },
  { id: "#3199", customer: "Sofia Reyes", date: "Nov 21", amount: "$612.00", status: "Paid" },
  { id: "#3198", customer: "Daniel Kim", date: "Nov 21", amount: "$45.00", status: "Refunded" },
  { id: "#3197", customer: "Ava Thompson", date: "Nov 20", amount: "$318.75", status: "Paid" },
];

function Dashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar collapsible="icon">
          <SidebarHeader className="flex-row items-center gap-2 px-4 py-5">
            <Activity className="h-5 w-5 shrink-0 text-sidebar-primary" />
            <span className="text-lg font-semibold group-data-[collapsible=icon]:hidden">Harbor</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {nav.map((n) => (
                    <SidebarMenuItem key={n.title}>
                      <SidebarMenuButton isActive={n.active ?? false} tooltip={n.title}>
                        <n.icon /><span>{n.title}</span>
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
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <h1 className="text-lg font-semibold">Overview</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium">Jonathan Gilreath</p>
                <p className="text-xs text-muted-foreground">Admin</p>
              </div>
              <Avatar><AvatarFallback className="bg-accent text-accent-foreground">JG</AvatarFallback></Avatar>
            </div>
          </header>

          <main className="flex-1 space-y-6 p-6">
            <div>
              <h2 className="text-2xl font-semibold">Welcome back, Jonathan</h2>
              <p className="text-muted-foreground">Here's how things are going this month.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => (
                <Card key={s.label}>
                  <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
                    <CardDescription>{s.label}</CardDescription>
                    <s.icon className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">{s.value}</p>
                    <p className="text-xs text-primary">{s.change} from last month</p>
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
                        <TableCell className="text-muted-foreground">{o.date}</TableCell>
                        <TableCell>
                          <Badge variant={o.status === "Paid" ? "default" : o.status === "Pending" ? "secondary" : "outline"}>{o.status}</Badge>
                        </TableCell>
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
