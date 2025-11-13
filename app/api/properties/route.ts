import { NextResponse } from "next/server";
import {connectDB} from "@/lib/mongo";
import Property from "@/models/Property";

export async function GET() {
  try {
    await connectDB();
    const properties = await Property.find({});
    return NextResponse.json(properties);
  } catch (error) {
    console.error("Error fetching properties:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
