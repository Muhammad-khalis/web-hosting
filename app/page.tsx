"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Dashboard } from "@/components/dashboard"
import { HostingAccounts } from "@/components/hosting-accounts"
import { Billing } from "@/components/billing"
import { Support } from "@/components/support"
import { Monitoring } from "@/components/monitoring"
import { AuthModal } from "@/components/auth-modal"

export default function Home() {
  const [currentPage, setCurrentPage] = useState("dashboard")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const handleLogin = (email: string, password: string) => {
    setIsAuthenticated(true)
    setUser({ email, name: email.split("@")[0] })
  }

  if (!isAuthenticated) {
    return <AuthModal onLogin={handleLogin} />
  }

  const renderPage = () => {
    switch (currentPage) {
      case "accounts":
        return <HostingAccounts />
      case "billing":
        return <Billing />
      case "support":
        return <Support />
      case "monitoring":
        return <Monitoring />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Navigation
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        user={user}
        onLogout={() => setIsAuthenticated(false)}
      />
      <main className="flex-1">{renderPage()}</main>
    </div>
  )
}
