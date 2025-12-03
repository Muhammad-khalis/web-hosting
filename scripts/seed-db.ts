import { getCollection } from "@/lib/mongodb"

async function seedDatabase() {
  try {
    console.log("[v0] Connecting to MongoDB...")
    const accountsCollection = await getCollection("accounts")

    // Clear existing data
    await accountsCollection.deleteMany({})
    console.log("[v0] Cleared existing accounts")

    // Insert sample data
    const sampleAccounts = [
      {
        userId: "demo-user",
        name: "Premium VPS - Web App",
        domain: "app.example.com",
        plan: "Premium VPS",
        status: "active",
        cpu: "8 vCPU",
        ram: "32GB",
        storage: "500GB SSD",
        ip: "192.168.1.1",
        monthlyPrice: 150,
        createdAt: new Date(),
        updatedAt: new Date(),
        renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      {
        userId: "demo-user",
        name: "Standard Shared Hosting",
        domain: "website.example.com",
        plan: "Shared Business",
        status: "active",
        cpu: "Shared",
        ram: "Unlimited",
        storage: "250GB",
        ip: "Shared",
        monthlyPrice: 25,
        createdAt: new Date(),
        updatedAt: new Date(),
        renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      {
        userId: "demo-user",
        name: "Development Environment",
        domain: "dev.example.com",
        plan: "Standard VPS",
        status: "suspended",
        cpu: "4 vCPU",
        ram: "16GB",
        storage: "200GB SSD",
        ip: "192.168.1.5",
        monthlyPrice: 50,
        createdAt: new Date(),
        updatedAt: new Date(),
        renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    ]

    const result = await accountsCollection.insertMany(sampleAccounts)
    console.log(`[v0] Successfully seeded ${result.insertedIds.length} accounts`)
  } catch (error) {
    console.error("[v0] Error seeding database:", error)
    process.exit(1)
  }
}

seedDatabase()
