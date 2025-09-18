// src/components/ProviderCard.jsx
import React from "react";

export default function ProviderCard({ provider }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition">
      <h2 className="text-xl font-semibold text-gray-800">
        {provider.firstName} {provider.lastName}
      </h2>
      <p className="text-gray-500 text-sm mb-2">Provider ID: {provider.providerId}</p>

      {/* Specialties */}
      <div className="mb-3">
        <span className="font-medium text-gray-700">Specialties: </span>
        <span className="text-gray-600">{provider.specialties.join(", ")}</span>
      </div>

      {/* Address */}
      <p className="text-gray-600 mb-1">
        <strong>Address:</strong> {provider.address}, {provider.zipCode}
      </p>

      {/* Contact */}
      <p className="text-gray-600">
        <strong>Email:</strong> {provider.contact.email}
        <br />
        <strong>Phone:</strong> {provider.contact.phone}
      </p>

      {/* Availability */}
      <div className="mt-3">
        <h4 className="font-medium text-gray-700 mb-1">Availability:</h4>
        <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
          {Object.entries(provider.availability).map(([day, time]) => (
            <li key={day}>
              <strong className="capitalize">{day}:</strong> {time}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}