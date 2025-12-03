import { getCollection } from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// DELETE /api/accounts/[id]
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const accountsCollection = await getCollection("accounts");

    const result = await accountsCollection.deleteOne({
      _id: new ObjectId(params.id),
    });

    if (result.deletedCount === 0) {
      return Response.json({ error: "Account not found" }, { status: 404 });
    }

    return Response.json({ message: "Account deleted successfully" });
  } catch (error) {
    console.error("Error deleting account:", error);
    return Response.json(
      { error: "Failed to delete account" },
      { status: 500 }
    );
  }
}

// PATCH /api/accounts/[id]
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const accountsCollection = await getCollection("accounts");

    // Destructure `value` to avoid "result is possibly null" TypeScript error
    const { value: updatedAccount } = await accountsCollection.findOneAndUpdate(
      { _id: new ObjectId(params.id) },
      {
        $set: {
          ...body,
          updatedAt: new Date(),
        },
      },
      {
        returnDocument: "after",
      }
    );

    if (!updatedAccount) {
      return Response.json({ error: "Account not found" }, { status: 404 });
    }

    return Response.json(updatedAccount);
  } catch (error) {
    console.error("Error updating account:", error);
    return Response.json(
      { error: "Failed to update account" },
      { status: 500 }
    );
  }
}
