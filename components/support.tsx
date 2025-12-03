import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageSquare, AlertCircle, Clock, CheckCircle } from "lucide-react"

const tickets = [
  {
    id: "TKT-2024-001",
    subject: "SSL Certificate Installation Issue",
    priority: "high",
    status: "open",
    created: "Jun 15, 2024",
    response: "Waiting for your response",
  },
  {
    id: "TKT-2024-002",
    subject: "Database Migration Assistance",
    priority: "medium",
    status: "in-progress",
    created: "Jun 12, 2024",
    response: "Support team is working on it",
  },
  {
    id: "TKT-2024-003",
    subject: "DNS Configuration Help",
    priority: "low",
    status: "resolved",
    created: "Jun 8, 2024",
    response: "Resolved on Jun 10, 2024",
  },
  {
    id: "TKT-2024-004",
    subject: "Email Account Setup",
    priority: "medium",
    status: "resolved",
    created: "Jun 5, 2024",
    response: "Resolved on Jun 6, 2024",
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case "open":
      return <AlertCircle className="text-destructive" size={20} />
    case "in-progress":
      return <Clock className="text-yellow-500" size={20} />
    case "resolved":
      return <CheckCircle className="text-green-500" size={20} />
    default:
      return null
  }
}

export function Support() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Support Tickets</h1>
          <p className="text-muted-foreground">Get help from our support team</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">Create New Ticket</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border p-6">
          <p className="text-muted-foreground text-sm">Open Tickets</p>
          <p className="text-3xl font-bold text-foreground mt-2">3</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-muted-foreground text-sm">In Progress</p>
          <p className="text-3xl font-bold text-foreground mt-2">2</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-muted-foreground text-sm">Resolved</p>
          <p className="text-3xl font-bold text-foreground mt-2">24</p>
        </Card>
        <Card className="bg-card border-border p-6">
          <p className="text-muted-foreground text-sm">Avg Response</p>
          <p className="text-3xl font-bold text-foreground mt-2">2h 15m</p>
        </Card>
      </div>

      <div className="space-y-3">
        {tickets.map((ticket) => (
          <Card key={ticket.id} className="bg-card border-border p-4 hover:bg-card/80 transition-colors cursor-pointer">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="mt-1">{getStatusIcon(ticket.status)}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-foreground">{ticket.subject}</p>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        ticket.priority === "high"
                          ? "bg-destructive/20 text-destructive"
                          : ticket.priority === "medium"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-blue-500/20 text-blue-400"
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {ticket.id} • Created {ticket.created}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">{ticket.response}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="ml-4 bg-transparent">
                <MessageSquare size={16} />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
