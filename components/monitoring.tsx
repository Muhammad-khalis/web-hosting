import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { AlertTriangle, CheckCircle } from "lucide-react"

const cpuData = [
  { time: "00:00", value: 35 },
  { time: "04:00", value: 28 },
  { time: "08:00", value: 52 },
  { time: "12:00", value: 65 },
  { time: "16:00", value: 48 },
  { time: "20:00", value: 42 },
  { time: "24:00", value: 38 },
]

const memoryData = [
  { time: "00:00", value: 45 },
  { time: "04:00", value: 38 },
  { time: "08:00", value: 62 },
  { time: "12:00", value: 75 },
  { time: "16:00", value: 58 },
  { time: "20:00", value: 52 },
  { time: "24:00", value: 48 },
]

const networkData = [
  { time: "00:00", in: 120, out: 89 },
  { time: "04:00", in: 95, out: 72 },
  { time: "08:00", in: 240, out: 180 },
  { time: "12:00", in: 380, out: 290 },
  { time: "16:00", in: 250, out: 200 },
  { time: "20:00", in: 180, out: 140 },
  { time: "24:00", in: 150, out: 110 },
]

export function Monitoring() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Server Monitoring</h1>
        <p className="text-muted-foreground">Real-time monitoring and performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">CPU Usage</p>
              <p className="text-3xl font-bold text-foreground mt-2">42%</p>
            </div>
            <CheckCircle className="text-green-500" size={24} />
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Memory Usage</p>
              <p className="text-3xl font-bold text-foreground mt-2">62%</p>
            </div>
            <AlertTriangle className="text-yellow-500" size={24} />
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Disk Usage</p>
              <p className="text-3xl font-bold text-foreground mt-2">48%</p>
            </div>
            <CheckCircle className="text-green-500" size={24} />
          </div>
        </Card>
      </div>

      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">CPU Usage (Last 24 hours)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={cpuData}>
            <defs>
              <linearGradient id="colorCPU" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.55 0.18 262)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="oklch(0.55 0.18 262)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0)" />
            <XAxis stroke="oklch(0.65 0 0)" />
            <YAxis stroke="oklch(0.65 0 0)" />
            <Tooltip contentStyle={{ backgroundColor: "oklch(0.12 0 0)", border: "1px solid oklch(0.2 0 0)" }} />
            <Area type="monotone" dataKey="value" stroke="oklch(0.55 0.18 262)" fillOpacity={1} fill="url(#colorCPU)" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Memory Usage (Last 24 hours)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={memoryData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0)" />
            <XAxis stroke="oklch(0.65 0 0)" />
            <YAxis stroke="oklch(0.65 0 0)" />
            <Tooltip contentStyle={{ backgroundColor: "oklch(0.12 0 0)", border: "1px solid oklch(0.2 0 0)" }} />
            <Line type="monotone" dataKey="value" stroke="oklch(0.5 0.2 180)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Network Traffic (Last 24 hours)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={networkData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0)" />
            <XAxis stroke="oklch(0.65 0 0)" />
            <YAxis stroke="oklch(0.65 0 0)" />
            <Tooltip contentStyle={{ backgroundColor: "oklch(0.12 0 0)", border: "1px solid oklch(0.2 0 0)" }} />
            <Legend />
            <Area
              type="monotone"
              dataKey="in"
              stackId="1"
              stroke="oklch(0.55 0.18 262)"
              fill="oklch(0.55 0.18 262)"
              fillOpacity={0.6}
            />
            <Area
              type="monotone"
              dataKey="out"
              stackId="1"
              stroke="oklch(0.5 0.2 180)"
              fill="oklch(0.5 0.2 180)"
              fillOpacity={0.6}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
