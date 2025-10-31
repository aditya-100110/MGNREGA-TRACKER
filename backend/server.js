import express from "express";
import cors from "cors";
import axios from "axios";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cron from "node-cron";



dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

//  MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mgnrega";
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log(" MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

//  Schema
const DistrictSchema = new mongoose.Schema({
  district: String,
  records: Array,
  lastFetched: { type: Date, default: Date.now }
});
const DistrictData = mongoose.model("DistrictData", DistrictSchema);

//  Fetch Data from Government API
const fetchFromGovAPI = async (district) => {
  try {
    const url = `https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722?api-key=579b464db66ec23bdd0000015ac9d98b5d2f42637e452c4ad6717b84&format=json&offset=0&limit=10000`;
    const res = await axios.get(url);
    return res.data.records.UTTARPRADESH;
    console.log(" Raw Data from API:", res.data.records[0]);

    
    
  } catch (err) {
    console.error("API Fetch error:", err.message);
    return null;
  }
};



//  GET district data (filtered by district name)
app.get("/api/mgnrega/:district", async (req, res) => {
  const { district } = req.params;

  try {
    let record = await DistrictData.findOne({ district: district.toLowerCase() });

    // Fetch new data if none exists or older than 24h
    const shouldFetch = !record || (Date.now() - record.lastFetched > 86400000);
    if (shouldFetch) {
      const data = await fetchFromGovAPI(district);

      if (data && data.records) {
        //  Filter only this district’s data from the full API
        const filtered = data.records.filter(
          (item) =>
            item.district_name &&
            item.district_name.toLowerCase() === district.toLowerCase()
        );

        if (!record) record = new DistrictData({ district: district.toLowerCase() });
        record.records = filtered;
        record.lastFetched = new Date();
        await record.save();
      }
    }

    if (!record || !record.records.length)
      return res.status(404).json({ message: "No data found for this district" });

    res.json(record);
  } catch (err) {
    console.error("Server error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});


app.get("/api/seed", async (req, res) => {
  try {
    await DistrictData.create({
      districtName: "Lucknow",
      month: "October",
      year: 2025,
      totalHouseholdsWorked: 12450,
      totalPersondaysGenerated: 73200,
      averageWageRate: 245
    });
    res.json({ message: "Sample data inserted ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


//  Auto-refresh every 24 hours
cron.schedule("0 0 * * *", async () => {
  console.log("⏳ Auto-refreshing data...");
  const all = await DistrictData.find();
  for (const r of all) {
    const fresh = await fetchFromGovAPI(r.district);
    if (fresh && fresh.records) {
      r.records = fresh.records;
      r.lastFetched = new Date();
      await r.save();
    }
  }
  console.log(" Auto-refresh complete");
});

// 🩺 Status endpoint
app.get("/api/status", async (req, res) => {
  const last = await DistrictData.findOne().sort({ lastFetched: -1 });
  res.json({
    status: "ok",
    lastFetched: last ? last.lastFetched : null,
  });
});

//  Location to district (bonus)
app.get("/api/nearest", async (req, res) => {
  const { lat, lon } = req.query;
  // A placeholder; ideally reverse geocode here
  res.json({ district: "lucknow" });
});
app.get("/api/data", (req, res) => {
  res.json([
    { district: "Lucknow", workers: 12450, projects: 73200 },
    { district: "Kanpur", workers: 9800, projects: 64000 },
    { district: "Varanasi", workers: 8700, projects: 53000 }
  ]);
});



//  Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
