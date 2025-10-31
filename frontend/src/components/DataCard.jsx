import React from "react";
import { FaTools, FaUsers, FaRupeeSign, FaFemale, FaClock, FaHome } from "react-icons/fa";

export default function DataCard({ data, district }) {
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 text-center">
      {/* जिला */}
      <div className="bg-green-100 border-l-8 border-green-600 p-4 rounded-xl shadow-md">
        <h2 className="text-xl font-bold text-green-800">📍 {district.toUpperCase()}</h2>
        <p className="text-sm text-gray-700">आपका जिला</p>
      </div>

      {/* कुल कार्य */}
      <div className="bg-green-200 border-l-8 border-green-700 p-4 rounded-xl shadow-md">
        <FaTools className="mx-auto text-3xl text-green-800" />
        <h2 className="text-xl font-bold text-green-900 mt-2">
          {data.totalWorks.toLocaleString()}
        </h2>
        <p className="text-sm text-gray-800">कुल कार्य</p>
      </div>

      {/* कुल कार्य दिवस */}
      <div className="bg-orange-200 border-l-8 border-orange-600 p-4 rounded-xl shadow-md">
        <FaUsers className="mx-auto text-3xl text-orange-700" />
        <h2 className="text-xl font-bold text-orange-900 mt-2">
          {data.totalMandays.toLocaleString()}
        </h2>
        <p className="text-sm text-gray-800">कुल कार्य दिवस</p>
      </div>

      {/* औसत वेतन */}
      <div className="bg-yellow-100 border-l-8 border-yellow-500 p-4 rounded-xl shadow-md">
        <FaRupeeSign className="mx-auto text-3xl text-yellow-700" />
        <h2 className="text-xl font-bold text-yellow-800 mt-2">
          ₹{data.avgWage}
        </h2>
        <p className="text-sm text-gray-800">औसत वेतन (प्रति दिन)</p>
      </div>

      {/* महिलाओं के कार्य दिवस */}
      <div className="bg-pink-100 border-l-8 border-pink-500 p-4 rounded-xl shadow-md">
        <FaFemale className="mx-auto text-3xl text-pink-700" />
        <h2 className="text-xl font-bold text-pink-800 mt-2">
          {data.womenDays || 0}
        </h2>
        <p className="text-sm text-gray-800">महिलाओं के कार्य दिवस</p>
      </div>

      {/* समय पर भुगतान */}
      <div
        className={`${
          Number(data.timelyPayments) > 90
            ? "bg-green-100 border-green-600"
            : "bg-red-100 border-red-600"
        } border-l-8 p-4 rounded-xl shadow-md`}
      >
        <FaClock className="mx-auto text-3xl text-gray-700" />
        <h2
          className={`text-xl font-bold mt-2 ${
            Number(data.timelyPayments) > 90 ? "text-green-700" : "text-red-700"
          }`}
        >
          {data.timelyPayments}%
        </h2>
        <p className="text-sm text-gray-800">समय पर भुगतान</p>
      </div>

      {/* 100 दिन कार्य वाले परिवार */}
      <div className="bg-blue-100 border-l-8 border-blue-500 p-4 rounded-xl shadow-md">
        <FaHome className="mx-auto text-3xl text-blue-700" />
        <h2 className="text-xl font-bold text-blue-800 mt-2">
          {data.hundredDaysHH || 0}
        </h2>
        <p className="text-sm text-gray-800">100 दिन कार्य वाले परिवार</p>
      </div>
    </div>
  );
}
