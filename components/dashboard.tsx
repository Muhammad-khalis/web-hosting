import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Card } from "@/components/ui/card"
import { Activity, AlertCircle, TrendingUp, Server } from "lucide-react"

const dashboardData = [
  { name: "Jan", accounts: 4, revenue: 2400, bandwidth: 2210 },
  { name: "Feb", accounts: 3, revenue: 1398, bandwidth: 2290 },
  { name: "Mar", accounts: 2, revenue: 9800, bandwidth: 2000 },
  { name: "Apr", accounts: 5, revenue: 3908, bandwidth: 2108 },
  { name: "May", accounts: 4, revenue: 4800, bandwidth: 2288 },
  { name: "Jun", accounts: 6, revenue: 3800, bandwidth: 2500 },
]

const statusData = [
  { name: "Active", value: 45, color: "oklch(0.5 0.2 180)" },
  { name: "Maintenance", value: 8, color: "oklch(0.6 0.15 40)" },
  { name: "Down", value: 2, color: "oklch(0.5 0.2 25)" },
]

export function Dashboard({ user }: { user: any }) {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back, {user?.name}</h1>
        <p className="text-muted-foreground">Here's what's happening with your hosting infrastructure</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Active Accounts</p>
              <p className="text-3xl font-bold text-foreground mt-2">1,234</p>
            </div>
            <div className="bg-primary/20 p-3 rounded-lg">
              <Server className="text-primary" size={24} />
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Monthly Revenue</p>
              <p className="text-3xl font-bold text-foreground mt-2">$45.2K</p>
            </div>
            <div className="bg-accent/20 p-3 rounded-lg">
              <TrendingUp className="text-accent" size={24} />
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Uptime</p>
              <p className="text-3xl font-bold text-foreground mt-2">99.9%</p>
            </div>
            <div className="bg-green-500/20 p-3 rounded-lg">
              <Activity className="text-green-500" size={24} />
            </div>
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Alerts</p>
              <p className="text-3xl font-bold text-foreground mt-2">12</p>
            </div>
            <div className="bg-destructive/20 p-3 rounded-lg">
              <AlertCircle className="text-destructive" size={24} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-card border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Account & Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboardData}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0)" />
              <XAxis stroke="oklch(0.65 0 0)" />
              <YAxis stroke="oklch(0.65 0 0)" />
              <Tooltip contentStyle={{ backgroundColor: "oklch(0.12 0 0)", border: "1px solid oklch(0.2 0 0)" }} />
              <Legend />
              <Line type="monotone" dataKey="accounts" stroke="oklch(0.55 0.18 262)" strokeWidth={2} />
              <Line type="monotone" dataKey="revenue" stroke="oklch(0.5 0.2 180)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="bg-card border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Server Status</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{item.name}</span>
                <span className="font-semibold text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Bandwidth Usage</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dashboardData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0)" />
            <XAxis stroke="oklch(0.65 0 0)" />
            <YAxis stroke="oklch(0.65 0 0)" />
            <Tooltip contentStyle={{ backgroundColor: "oklch(0.12 0 0)", border: "1px solid oklch(0.2 0 0)" }} />
            <Bar dataKey="bandwidth" fill="oklch(0.55 0.18 262)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
