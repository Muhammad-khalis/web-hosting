"use client"

import { LogOut, BarChart3, Server, CreditCard, Ticket, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavigationProps {
  currentPage: string
  onNavigate: (page: string) => void
  user: any
  onLogout: () => void
}

export function Navigation({ currentPage, onNavigate, user, onLogout }: NavigationProps) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "accounts", label: "Hosting Accounts", icon: Server },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "monitoring", label: "Monitoring", icon: BarChart3 },
    { id: "support", label: "Support", icon: Ticket },
  ]

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border h-screen sticky top-0 overflow-y-auto">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <span className="text-sidebar-primary-foreground font-bold text-sm">W</span>
          </div>
          <div>
            <h1 className="font-bold text-sidebar-foreground">WHMS</h1>
            <p className="text-xs text-muted-foreground">Hosting Manager</p>
          </div>
        </div>
        <div className="bg-sidebar-accent/20 rounded-lg p-3">
          <p className="text-xs text-sidebar-foreground font-medium">{user?.email}</p>
          <p className="text-xs text-muted-foreground">Administrator</p>
        </div>
      </div>

      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                isActive
                  ? "bg-sidebar-primary/20 text-sidebar-primary border border-sidebar-primary"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/10 hover:text-sidebar-foreground"
              }`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="p-4 absolute bottom-0 w-64 border-t border-sidebar-border bg-sidebar">
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full flex items-center justify-center gap-2 bg-transparent"
        >
          <LogOut size={16} />
          Logout
        </Button>
      </div>
    </aside>
  )
}
