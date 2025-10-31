import React, { useState, useEffect } from "react";

export default function DistrictSelector({ district, setDistrict }) {
  const [districts, setDistricts] = useState([]);

  useEffect(() => {
    async function fetchDistricts() {
      try {
        const response = await fetch(
          "https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722?api-key=579b464db66ec23bdd0000015ac9d98b5d2f42637e452c4ad6717b84&format=json&offset=0&limit=10000"
        );
        const data = await response.json();

        // Extract unique district names
        const uniqueDistricts = [
          ...new Set(data.records.map((r) => r.district_name).filter(Boolean)),
        ].sort();

        setDistricts(uniqueDistricts);
      } catch (error) {
        console.error("Error loading districts:", error);
      }
    }

    fetchDistricts();
  }, []);

  return (
    <div className="flex flex-col items-center justify-between mb-4">
      <label
        htmlFor="district"
        className="text-lg font-semibold text-green-800 mb-2 sm:mb-0"
      >
        अपना जिला चुनें:
      </label>

      <select
        id="district"
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
        className="p-2 border border-green-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 w-64 text-center"
      >
        <option value="">— जिला चुनें —</option>

        {districts.length === 0 ? (
          <option disabled>लोड हो रहा है...</option>
        ) : (
          districts.map((d) => (
            <option key={d} value={d.toLowerCase()}>
              {d.charAt(0).toUpperCase() + d.slice(1).toLowerCase()}
            </option>
          ))
        )}
      </select>
    </div>
  );
}
