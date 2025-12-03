export interface HostingAccount {
  _id?: string
  userId: string
  name: string
  domain: string
  plan: string
  status: "active" | "suspended" | "inactive"
  cpu: string
  ram: string
  storage: string
  ip: string
  createdAt: Date
  updatedAt: Date
  monthlyPrice: number
  renewalDate: Date
}

export interface CreateAccountInput {
  name: string
  domain: string
  plan: string
  cpu: string
  ram: string
  storage: string
  ip: string
  monthlyPrice: number
}
