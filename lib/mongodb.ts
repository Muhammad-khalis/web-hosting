import { MongoClient, type Db } from "mongodb"

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/whms"

  const client = new MongoClient(uri)
  await client.connect()

  const db = client.db("whms")

  cachedClient = client
  cachedDb = db

  return { client, db }
}

export async function getCollection(name: string) {
  const { db } = await connectToDatabase()
  return db.collection(name)
}
