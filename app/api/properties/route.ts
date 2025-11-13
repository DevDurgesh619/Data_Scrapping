import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongo";
import Property from "@/models/Property";

export async function GET() {
  try {
     await connectToDatabase();
    const properties = await Property.find({});
    return NextResponse.json(properties);
  } catch (error) {
    console.error("Error fetching properties:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
