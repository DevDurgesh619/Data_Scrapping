import Property from "@/models/Property";
import { connectToDatabase } from "@/lib/mongo";
import PropertyList from "./PropertyList";

export default async function PropertiesPage() {
  await connectToDatabase();

  const properties = await Property.find().lean();

  // Convert MongoDB docs to plain JSON objects
  const plainProperties = JSON.parse(JSON.stringify(properties));

  return (
    <main className="min-h-screen p-8 bg-gray-100">
      <PropertyList properties={plainProperties} />
    </main>
  );
}
