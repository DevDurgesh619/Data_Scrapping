import Image from "next/image";

interface PropertyTileProps {
  property: any;
  onViewDetails: (property: any) => void;
}

export default function PropertyTile({ property, onViewDetails }: PropertyTileProps) {
  return (
    <div
      className="bg-white rounded-2xl shadow hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden cursor-pointer"
      onClick={() => onViewDetails(property)}
    >
      {/* Image */}
      <div className="relative w-full h-48">
        <Image
  src={
    property.image_url && property.image_url.startsWith("http")
      ? property.image_url
      : "/pexels-binyaminmellish-186077.jpg"
  }
  alt={property.title || "Property"}
  fill
  sizes="100vw"
  unoptimized
  priority
  className="object-cover"
/>

      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-4 space-y-2">
        <h3 className="text-lg font-semibold line-clamp-2">{property.title}</h3>
        <p className="text-gray-500">{property.city || "New Delhi"}</p>
        <p className="text-sm text-gray-700">
          <strong>Bank:</strong> {property.bank || "N/A"}
        </p>
        <p className="text-green-600 font-semibold">
          ₹{property.price?.toLocaleString("en-IN") || "N/A"}
        </p>
        <p className="text-sm text-gray-500">
          Auction: {property.auction_date || "N/A"}
        </p>

        <button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition">
          View Details
        </button>
      </div>
    </div>
  );
}
