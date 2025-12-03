"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Server, Trash2, Copy, Globe } from "lucide-react"
import { AddAccountModal } from "@/components/add-account-modal"
import type { HostingAccount } from "@/models/account"

export function HostingAccounts() {
  const [accounts, setAccounts] = useState<HostingAccount[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const userId = "demo-user"

  const fetchAccounts = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`/api/accounts?userId=${userId}`)
      if (response.ok) {
        const data = await response.json()
        setAccounts(data)
      }
    } catch (error) {
      console.error("[v0] Error fetching accounts:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchAccounts()
  }, [])

  const handleDeleteAccount = async (accountId: string) => {
    if (!confirm("Are you sure you want to delete this account?")) return

    try {
      const response = await fetch(`/api/accounts/${accountId}`, {
        method: "DELETE",
      })
      if (response.ok) {
        console.log("[v0] Account deleted successfully")
        setAccounts(accounts.filter((acc) => acc._id !== accountId))
      }
    } catch (error) {
      console.error("[v0] Error deleting account:", error)
    }
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hosting Accounts</h1>
          <p className="text-muted-foreground">Manage your hosting accounts and services</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90">
          Add New Account
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center p-8 text-muted-foreground">Loading accounts...</div>
      ) : accounts.length === 0 ? (
        <Card className="bg-card border-border p-8 text-center">
          <p className="text-muted-foreground mb-4">No hosting accounts yet</p>
          <Button onClick={() => setIsModalOpen(true)} className="bg-primary hover:bg-primary/90">
            Create Your First Account
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {accounts.map((account) => (
            <Card key={account._id} className="bg-card border-border p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/20 p-3 rounded-lg">
                    <Server className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{account.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Globe size={16} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{account.domain}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      account.status === "active"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {account.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4 py-4 border-t border-b border-border">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Plan</p>
                  <p className="text-sm font-medium text-foreground mt-1">{account.plan}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">CPU</p>
                  <p className="text-sm font-medium text-foreground mt-1">{account.cpu}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">RAM</p>
                  <p className="text-sm font-medium text-foreground mt-1">{account.ram}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Storage</p>
                  <p className="text-sm font-medium text-foreground mt-1">{account.storage}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">IP Address</p>
                  <p className="text-sm font-medium text-foreground mt-1 break-all">{account.ip}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 flex items-center justify-center gap-2 bg-transparent">
                  <Copy size={16} />
                  Manage
                </Button>
                <Button variant="outline" className="flex-1 flex items-center justify-center gap-2 bg-transparent">
                  <Globe size={16} />
                  Domains
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleDeleteAccount(account._id || "")}
                  className="hover:bg-destructive/20"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <AddAccountModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAccountAdded={fetchAccounts}
        userId={userId}
      />
    </div>
  )
}
