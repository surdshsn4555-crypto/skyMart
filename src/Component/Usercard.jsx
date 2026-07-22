import React from "react";

const UserCard = ({ user }) => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-indigo-500 text-white flex items-center justify-center text-3xl font-bold">
          {user.address.city.charAt(0).toUpperCase()}
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center text-gray-800 capitalize">
        {user.address.city}
      </h2>

      <p className="text-center text-gray-500 mb-5">
        User Address Information
      </p>

      {/* Address Details */}
      <div className="space-y-3">
        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Street</span>
          <span className="capitalize">{user.address.street}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">House No.</span>
          <span>{user.address.number}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Zip Code</span>
          <span>{user.address.zipcode}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-semibold text-gray-600">Latitude</span>
          <span>{user.address.geolocation.lat}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold text-gray-600">Longitude</span>
          <span>{user.address.geolocation.long}</span>
        </div>
      </div>

      {/* Button */}
      <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition">
        View Location
      </button>
    </div>
  );
};

export default UserCard;