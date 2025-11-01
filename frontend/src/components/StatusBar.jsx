import React from "react";

export default function StatusBar() {
  return (
    <div className="mt-6 py-2 bg-orange-100 text-center rounded-lg text-sm text-orange-800">
      <p>डेटा स्रोत: <a href="https://nrega.nic.in" target="_blank" rel="noopener noreferrer" className="underline">महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम</a></p>
      <p>अंतिम अपडेट: {new Date().toLocaleDateString("hi-IN")}</p>
    </div>
  );
}
