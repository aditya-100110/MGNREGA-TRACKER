import React, { useState, useEffect } from "react";
import DistrictSelector from "./components/DistrictSelector";
import DataCard from "./components/DataCard";
import ChartSection from "./components/ChartSection";
import StatusBar from "./components/StatusBar";
import { fetchDistrictData, getNearestDistrict } from "./utils/api";

export default function App() {
  const [district, setDistrict] = useState("lucknow");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(true);
  const [detectedDistrict, setDetectedDistrict] = useState(null);
  const [error, setError] = useState(null);
  const [isAutoDetect, setIsAutoDetect] = useState(false);

  // 🌍 Detect user location on first load
  useEffect(() => {
    if (!navigator.geolocation) {
      console.warn("Geolocation not supported");
      setLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await getNearestDistrict(latitude, longitude);
          if (res.data?.district) {
            setDetectedDistrict(res.data.district);
            setDistrict(res.data.district);
            setIsAutoDetect(true);
          }
        } catch (err) {
          console.error("Error detecting district:", err);
        } finally {
          setLocating(false);
        }
      },
      (err) => {
        console.warn("Location access denied:", err);
        setLocating(false);
      }
    );
  }, []);

  // 📊 Fetch data whenever district changes
  useEffect(() => {
    if (!district) return;

    const getData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchDistrictData(district);
        setData(res.data);
      } catch (e) {
        console.error(e);
        setError("⚠️ डेटा लोड करने में दिक्कत आ रही है, कृपया बाद में कोशिश करें।");
        setData(null);
      }
      setLoading(false);
    };

    getData();
  }, [district]);

  const handleDistrictChange = (newDist) => {
    setIsAutoDetect(false);
    setDistrict(newDist);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fefae0] to-[#e9edc9] p-4 sm:p-6 font-['Mukta']">
      {/* Header Section */}
      <header className="text-center space-y-3">
        <img
          src="/images/mgnrega-up-poster.jpg"
          alt="MGNREGA Uttar Pradesh Banner"
          className="mx-auto rounded-2xl shadow-lg w-full max-w-4xl h-72 object-cover border-4 border-[#606c38]"
        />
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#283618] drop-shadow-md">
          🌾 मनरेगा ट्रैकर – उत्तर प्रदेश
        </h1>
        <p className="text-xl text-[#6b705c] font-semibold">
          अपने जिले की मनरेगा जानकारी आसानी से देखें
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto mt-6 bg-white/90 p-6 rounded-3xl shadow-lg border-4 border-[#ccd5ae] space-y-4">
        <DistrictSelector district={district} setDistrict={handleDistrictChange} />

        {/* Loading Messages */}
        {loading && isAutoDetect && detectedDistrict && (
          <div className="bg-green-100 border-2 border-green-700 text-green-800 p-4 rounded-xl text-center font-semibold text-lg animate-pulse">
            📍 आपका जिला{" "}
            <span className="text-green-900 font-bold">
              {detectedDistrict.toUpperCase()}
            </span>{" "}
            पाया गया है,<br />
            डेटा तैयार किया जा रहा है...
          </div>
        )}

        {loading && !isAutoDetect && (
          <div className="bg-yellow-100 border-2 border-yellow-600 text-yellow-800 p-4 rounded-xl text-center font-semibold text-lg animate-pulse">
            ⏳ डेटा लोड हो रहा है, कृपया प्रतीक्षा करें...
          </div>
        )}

        {error && (
          <div className="bg-red-100 border-2 border-red-600 text-red-800 p-4 rounded-xl text-center font-semibold">
            {error}
          </div>
        )}

        {!loading && data && (
          <>
            <DataCard data={data} district={district} />
            <ChartSection data={data} />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-8 text-center space-y-3">
        <StatusBar />
        <p className="text-sm text-[#283618]">
          © 2025 | ग्रामीण विकास हेतु मनरेगा डेटा पोर्टल | Developed with ❤️ by{" "}
          <span className="font-bold text-green-700">Aditya Saini</span>
        </p>
      </footer>
    </div>
  );
}
