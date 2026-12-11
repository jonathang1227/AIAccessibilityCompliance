import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { LayoutDashboard, BarChart3, Users, ShoppingBag, Settings, TrendingUp, TrendingDown, DollarSign, UserPlus, Activity } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger, SidebarFooter,
} from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Overview" },
      { name: "description", content: "Revenue, customers and recent orders at a glance." },
      { property: "og:title", content: "Dashboard — Overview" },
      { property: "og:description", content: "Revenue, customers and recent orders at a glance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const user = { name: "Jonathan Gilreath", role: "Admin" };

const nav = [
  { title: "Overview", icon: LayoutDashboard, active: true },
  { title: "Analytics", icon: BarChart3 },
  { title: "Customers", icon: Users },
  { title: "Orders", icon: ShoppingBag },
  { title: "Settings", icon: Settings },
];

const stats = [
  { label: "Revenue", value: "$48,290", change: 12.4, icon: DollarSign },
  { label: "New customers", value: "1,284", change: 8.1, icon: UserPlus },
  { label: "Orders", value: "3,912", change: -2.3, icon: ShoppingBag },
  { label: "Conversion", value: "4.7%", change: 0.6, icon: Activity },
];

const chartData = [
  { month: "Jan", revenue: 28000, expenses: 19000 },
  { month: "Feb", revenue: 31000, expenses: 21000 },
  { month: "Mar", revenue: 29500, expenses: 20500 },
  { month: "Apr", revenue: 35000, expenses: 22000 },
  { month: "May", revenue: 38200, expenses: 23500 },
  { month: "Jun", revenue: 41000, expenses: 24000 },
  { month: "Jul", revenue: 44800, expenses: 26000 },
  { month: "Aug", revenue: 48290, expenses: 27200 },
];

const chartConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
  expenses: { label: "Expenses", color: "var(--chart-2)" },
} satisfies ChartConfig;

const orders = [
  { id: "#4821", customer: "Maya Chen", date: "Nov 22", amount: "$249.00", status: "Paid" },
  { id: "#4820", customer: "Luis Ortega", date: "Nov 22", amount: "$89.50", status: "Pending" },
  { id: "#4819", customer: "Priya Nair", date: "Nov 21", amount: "$1,120.00", status: "Paid" },
  { id: "#4818", customer: "Tom Becker", date: "Nov 21", amount: "$56.00", status: "Refunded" },
  { id: "#4817", customer: "Aisha Bello", date: "Nov 20", amount: "$410.25", status: "Paid" },
];

const statusVariant = { Paid: "default", Pending: "secondary", Refunded: "destructive" } as const;

function initials(n: string) {
  return n.split(" ").map((p) => p[0]).join("");
}

function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-4 py-5">
        <span className="font-display text-xl font-semibold text-sidebar-primary group-data-[collapsible=icon]:hidden">Ledgerly</span>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton isActive={item.active === true} tooltip={item.title}>
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-3">
        <div className="flex items-center gap-3">
          <Avatar className="size-8"><AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs font-semibold">{initials(user.name)}</AvatarFallback></Avatar>
          <div className="text-sm leading-tight group-data-[collapsible=icon]:hidden">
            <div className="font-semibold">{user.name}</div>
            <div className="text-xs opacity-70">{user.role}</div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function Dashboard() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <header className="flex h-14 items-center gap-3 border-b bg-card px-4">
            <SidebarTrigger />
            <span className="text-sm text-muted-foreground">Overview</span>
          </header>
          <main className="flex-1 space-y-6 p-6">
            <div>
              <p className="text-sm text-muted-foreground">Good evening,</p>
              <h1 className="font-display text-3xl font-semibold">{user.name.split(" ")[0]}</h1>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((s) => {
                const up = s.change >= 0;
                return (
                  <Card key={s.label}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardDescription>{s.label}</CardDescription>
                      <s.icon className="size-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="font-display text-2xl font-semibold">{s.value}</div>
                      <div className={`mt-1 flex items-center gap-1 text-xs ${up ? "text-success" : "text-destructive"}`}>
                        {up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                        {up ? "+" : ""}{s.change}% vs last month
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="font-display">Revenue vs expenses</CardTitle>
                <CardDescription>January – August 2026</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-72 w-full">
                  <AreaChart data={chartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area dataKey="expenses" type="monotone" stroke="var(--color-expenses)" fill="var(--color-expenses)" fillOpacity={0.2} />
                    <Area dataKey="revenue" type="monotone" stroke="var(--color-revenue)" fill="var(--color-revenue)" fillOpacity={0.25} />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-display">Recent orders</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order</TableHead><TableHead>Customer</TableHead><TableHead>Date</TableHead>
                      <TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o.id}>
                        <TableCell className="font-medium">{o.id}</TableCell>
                        <TableCell>{o.customer}</TableCell>
                        <TableCell className="text-muted-foreground">{o.date}</TableCell>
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
    </SidebarProvider>
  );
}
