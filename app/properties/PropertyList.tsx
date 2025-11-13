"use client";

import { useState } from "react";

export default function PropertyList({ properties }:any) {
  const [selected, setSelected] = useState(null);
  const [delhiPreview, setDelhiPreview] = useState(false);

  // Delhi filtered page link
  const delhiFilteredLink = "https://baanknet.com/property-listing";

  return (
    <main className="min-h-screen p-8 bg-gray-100">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800 text-center sm:text-left">
          🏘️ New Delhi Properties
        </h1>

        <button
          onClick={() => setDelhiPreview(true)}
          className="mt-4 sm:mt-0 bg-indigo-600 text-white px-5 py-2 rounded-xl shadow-md hover:bg-indigo-700 transition"
        >
          View Delhi Property
        </button>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property:any) => (
          <div
            key={property.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden border border-gray-200"
          >
            <img
              src={property.photo}
              alt={property.title}
              className="object-cover w-full h-48 transition-transform duration-500 group-hover:scale-110"
            />

            <div className="p-5">
              <h2 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                {property.title}
              </h2>
              <p className="text-gray-600 text-sm mb-1">{property.city}</p>
              <p className="text-gray-700 text-sm">
                <strong>Bank:</strong> {property.bank}
              </p>
              <p className="text-green-700 font-semibold text-md">
                ₹{property.price.toLocaleString("en-IN")}
              </p>
              <p className="text-gray-500 text-sm mb-3">
                Auction: {property.auction}
              </p>

              {property.link ? (
                <button
                  onClick={() => setSelected(property)}
                  className="block w-full bg-blue-600 text-white text-center py-2 rounded-xl hover:bg-blue-700 transition"
                >
                  View Details
                </button>
              ) : (
                <div className="text-gray-400 text-center py-2 border border-gray-200 rounded-xl">
                  No Link Available
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Property Detail Iframe Preview */}
      {selected && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-6">
          <div className="relative bg-white rounded-2xl w-full max-w-5xl h-[80vh] overflow-hidden shadow-lg">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 bg-red-500 text-white px-4 py-1 rounded-xl z-10 hover:bg-red-600 transition"
            >
              ✕
            </button>
            <a
            //@ts-ignore
              href={selected.link}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 left-3 bg-green-600 text-white px-4 py-1 rounded-xl z-10 hover:bg-green-700 transition"
            >
              Go to Website
            </a>
            <iframe
            //@ts-ignore
              src={selected.link}
              className="w-full h-full rounded-2xl border-none"
              //@ts-ignore
              title={selected.title}
            />
          </div>
        </div>
      )}

      {/* Delhi Property Iframe Preview */}
      {delhiPreview && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-6">
          <div className="relative bg-white rounded-2xl w-full max-w-5xl h-[80vh] overflow-hidden shadow-lg">
            <button
              onClick={() => setDelhiPreview(false)}
              className="absolute top-3 right-3 bg-red-500 text-white px-4 py-1 rounded-xl z-10 hover:bg-red-600 transition"
            >
              ✕
            </button>
            <a
              href={delhiFilteredLink}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 left-3 bg-green-600 text-white px-4 py-1 rounded-xl z-10 hover:bg-green-700 transition"
            >
              Go to Website
            </a>
            <iframe
              src={delhiFilteredLink}
              className="w-full h-full rounded-2xl border-none"
              title="Delhi Properties"
            />
          </div>
        </div>
      )}
    </main>
  );
}
