import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, Download, Eye } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

const billingData = [
  { month: "Jan", spent: 2400, limit: 5000 },
  { month: "Feb", spent: 1398, limit: 5000 },
  { month: "Mar", spent: 9800, limit: 5000 },
  { month: "Apr", spent: 3908, limit: 5000 },
  { month: "May", spent: 4800, limit: 5000 },
  { month: "Jun", spent: 3800, limit: 5000 },
]

const invoices = [
  { id: "INV-2024-001", date: "Jun 1, 2024", amount: "$3,800", status: "Paid", due: "Jun 30, 2024" },
  { id: "INV-2024-002", date: "May 1, 2024", amount: "$4,800", status: "Paid", due: "May 31, 2024" },
  { id: "INV-2024-003", date: "Apr 1, 2024", amount: "$3,908", status: "Paid", due: "Apr 30, 2024" },
  { id: "INV-2024-004", date: "Mar 1, 2024", amount: "$9,800", status: "Overdue", due: "Mar 31, 2024" },
]

export function Billing() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Billing & Invoices</h1>
        <p className="text-muted-foreground">Manage your billing and payment information</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border p-6">
          <p className="text-muted-foreground text-sm">Current Balance</p>
          <p className="text-3xl font-bold text-foreground mt-2">$2,543.00</p>
          <Button className="w-full mt-4 bg-primary hover:bg-primary/90">Make Payment</Button>
        </Card>

        <Card className="bg-card border-border p-6">
          <p className="text-muted-foreground text-sm">Monthly Spending</p>
          <p className="text-3xl font-bold text-foreground mt-2">$3,800</p>
          <p className="text-xs text-muted-foreground mt-2">Last 30 days</p>
        </Card>

        <Card className="bg-card border-border p-6">
          <p className="text-muted-foreground text-sm">Next Invoice</p>
          <p className="text-3xl font-bold text-foreground mt-2">Jul 1</p>
          <p className="text-xs text-muted-foreground mt-2">Estimated: $3,800</p>
        </Card>
      </div>

      <Card className="bg-card border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Spending Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={billingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.2 0 0)" />
            <XAxis stroke="oklch(0.65 0 0)" />
            <YAxis stroke="oklch(0.65 0 0)" />
            <Tooltip contentStyle={{ backgroundColor: "oklch(0.12 0 0)", border: "1px solid oklch(0.2 0 0)" }} />
            <Legend />
            <Bar dataKey="spent" fill="oklch(0.55 0.18 262)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="limit" fill="oklch(0.25 0 0)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Invoices</h2>
        <div className="space-y-3">
          {invoices.map((invoice) => (
            <Card key={invoice.id} className="bg-card border-border p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-primary/20 p-2 rounded">
                  <CreditCard className="text-primary" size={20} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{invoice.id}</p>
                  <p className="text-xs text-muted-foreground">
                    {invoice.date} • Due: {invoice.due}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-semibold text-foreground">{invoice.amount}</p>
                  <p
                    className={`text-xs font-medium ${invoice.status === "Paid" ? "text-green-400" : "text-destructive"}`}
                  >
                    {invoice.status}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="outline" title="View">
                    <Eye size={16} />
                  </Button>
                  <Button size="icon" variant="outline" title="Download">
                    <Download size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
