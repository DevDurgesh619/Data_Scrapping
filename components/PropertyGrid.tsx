'use client';

import React, { useState } from "react";
import PropertyTile from "./PropertyTile";

interface PropertyData {
  propertyId?: number;
  price?: number;
  propertySubType?: string;
  typeOfAsset?: string;
  possessionType?: string;
  postedOn?: string;
  ownershipType?: string;
  bankName?: string;
  summaryDescription?: string;
  city?: string;
  stateName?: string;
  link?: string;
}

interface PropertyGridProps {
  properties: PropertyData[];
}

export default function PropertyGrid({ properties }: PropertyGridProps) {
  const [selectedProperty, setSelectedProperty] = useState<PropertyData | null>(null);

  const handleViewDetails = (property: PropertyData) => {
    setSelectedProperty(property);
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center flex justify-center items-center gap-2">
        🏠 Dwarka Property Listings
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property) => (
          <PropertyTile
            key={property.propertyId ?? Math.random()}
            property={property}
            onViewDetails={handleViewDetails}
          />
        ))}
      </div>

      {/* Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-[90%] md:w-[70%] lg:w-[60%] overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-3 bg-blue-600 text-white">
              <h2 className="text-lg font-semibold">
                {selectedProperty.summaryDescription ?? "Property Details"}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-white hover:text-gray-200 text-xl"
              >
                ✕
              </button>
            </div>

            {/* Iframe */}
            <div className="p-4 bg-gray-50">
              {selectedProperty.link ? (
                <iframe
                  src={selectedProperty.link}
                  className="w-full h-[500px] rounded-lg border border-gray-200"
                  title="Property Preview"
                ></iframe>
              ) : (
                <p className="text-center text-gray-500 py-10">
                  No preview available.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
