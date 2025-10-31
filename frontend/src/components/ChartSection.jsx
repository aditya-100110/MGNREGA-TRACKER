import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  LabelList,
} from "recharts";

export default function ChartSection({ data }) {
  if (!data?.monthlyData?.length) return null;

  // Prepare chart data
  const chartData = data.monthlyData.map((item) => ({
    name: item.month,
    works: Number(item.works) || 0,
  }));

  // Find min and max for color scaling
  const values = chartData.map((d) => d.works);
  const maxVal = Math.max(...values);
  const minVal = Math.min(...values);

  // ✅ Color logic (green = high, orange = medium, red = low)
  const getColor = (val) => {
    if (val === maxVal) return "#16a34a"; // 🟢 highest
    if (val === minVal) return "#dc2626"; // 🔴 lowest
    return "#f97316"; // 🟠 middle
  };

  return (
    <div className="mt-8 bg-gradient-to-r from-green-50 to-yellow-50 rounded-2xl shadow-lg p-6 border border-green-200">
      <h2 className="text-2xl font-bold text-green-800 mb-4 text-center">
        📊 महीनेवार कार्य विश्लेषण
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
            <XAxis
              dataKey="name"
              stroke="#14532d"
              tick={{ fill: "#14532d", fontWeight: 600 }}
            />
            <YAxis
              stroke="#14532d"
              tick={{ fill: "#14532d", fontWeight: 600 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#f0fdf4",
                border: "1px solid #86efac",
              }}
              cursor={{ fill: "#f7fee7" }}
            />
            <Bar dataKey="works" radius={[10, 10, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.works)} />
              ))}
              <LabelList
                dataKey="works"
                position="top"
                fill="#000"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="text-center text-green-800 mt-4 font-medium">
        🟢 अधिक कार्य वाले महीने | 🟠 औसत | 🔴 कम कार्य वाले महीने
      </p>
    </div>
  );
}
