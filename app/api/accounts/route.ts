import { getCollection } from "@/lib/mongodb"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") || "demo-user"

    const accountsCollection = await getCollection("accounts")
    const accounts = await accountsCollection.find({ userId }).sort({ createdAt: -1 }).toArray()

    return Response.json(accounts)
  } catch (error) {
    console.error("[v0] Error fetching accounts:", error)
    return Response.json({ error: "Failed to fetch accounts" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") || "demo-user"

    const body = await request.json()
    const accountsCollection = await getCollection("accounts")

    const newAccount = {
      userId,
      ...body,
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
      renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    }

    const result = await accountsCollection.insertOne(newAccount)

    return Response.json({
      _id: result.insertedId,
      ...newAccount,
    })
  } catch (error) {
    console.error("[v0] Error creating account:", error)
    return Response.json({ error: "Failed to create account" }, { status: 500 })
  }
}
