

//  DISTRICT LOCATION DATA 
const districts = [
  { district: "lucknow", lat: 26.85, lon: 80.95 },
  { district: "kanpur nagar", lat: 26.47, lon: 80.35 },
  { district: "varanasi", lat: 25.32, lon: 82.98 },
  { district: "agra", lat: 27.18, lon: 78.02 },
  { district: "prayagraj", lat: 25.45, lon: 81.85 },
  { district: "moradabad", lat: 28.84, lon: 78.76 },
];

// --- HAVERSINE DISTANCE FUNCTION ---
function distance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// --- FETCH DISTRICT DATA ---
export async function fetchDistrictData(district) {
  const API_URL = `https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722?api-key=579b464db66ec23bdd0000015ac9d98b5d2f42637e452c4ad6717b84&format=json&offset=0&limit=10000`;

  const response = await fetch(API_URL);
  const data = await response.json();

  console.log("Full API Data:", data);

  // ✅ Filter for selected district
  const filtered = data.records.filter(
    (r) =>
      r.district_name &&
      r.district_name.toLowerCase() === district.toLowerCase()
  );

  if (!filtered.length) {
    return { data: null, message: "इस जिले के लिए कोई डेटा उपलब्ध नहीं है" };
  }

  // ✅ Calculate totals using actual API fields
  const totalWorks = filtered.reduce(
    (sum, r) => sum + (Number(r.Total_No_of_Works_Takenup) || 0),
    0
  );
  const totalMandays = filtered.reduce(
    (sum, r) => sum + (Number(r.Persondays_of_Central_Liability_so_far) || 0),
    0
  );
  const avgWage =
    filtered.reduce(
      (sum, r) => sum + (Number(r.Average_Wage_rate_per_day_per_person) || 0),
      0
    ) / filtered.length;

  // ✅ Format data for your frontend components
  const formattedData = {
    totalWorks,
    totalMandays,
    avgWage: avgWage.toFixed(2),
    monthlyData: filtered.map((r) => ({
      month: r.month || "N/A",
      works: Number(r.Total_No_of_Works_Takenup) || 0,
    })),
  };

  return { data: formattedData };
}

// --- FIND NEAREST DISTRICT BASED ON COORDINATES ---
export async function getNearestDistrict(lat, lon) {
  if (!lat || !lon) return { data: { district: "lucknow" } }; // fallback

  let nearest = districts[0];
  let minDist = Infinity;

  districts.forEach((d) => {
    const dist = distance(lat, lon, d.lat, d.lon);
    if (dist < minDist) {
      minDist = dist;
      nearest = d;
    }
  });

  return { data: { district: nearest.district } };
}
