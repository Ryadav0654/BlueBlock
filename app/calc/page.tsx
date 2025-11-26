"use client";
import React, { useState } from "react";
import { calculateCarbonCredits, IsequestrationRates } from "@/lib/calculateCarbonCredits";


type CarbonCreditsResult = {
  grossCredits: number;
  bufferDeduction: number;
  netCredits: number;
};

export default function CarbonCalculatorForm() {
  const [area, setArea] = useState<string>("");
  const [buffer, setBuffer] = useState<string>("15");
  const [ecosystem, setEcosystem] = useState("mangrove");
  const [result, setResult] = useState<CarbonCreditsResult | null>(null);

  const handleCalculate = () => {
    const credits = calculateCarbonCredits({
      areaHectares: Number(area),
      ecosystem: ecosystem as keyof IsequestrationRates,
      bufferPercentage: Number(buffer),
    });
    setResult(credits);
  };

  return (
    <section className="bg-gray-100 py-12 min-h-screen text-black">
    <div className="max-w-xl mx-auto bg-transparent  p-6 rounded-xl">
      <h2 className="w-full text-3xl font-extrabold text-orange-500 mb-4">Carbon Credit Calculator</h2>

      <label className="block mb-2">Project Area (in hectares)</label>
      <input
        type="number"
        value={area}
        onChange={(e) => setArea(e.target.value)}
        className="w-full p-2 border rounded mb-4"
        placeholder="Enter area in hectares"
      />
      <label className="block mb-2">Buffer (in Percentage)</label>
      <input
        type="number"
        value={buffer}
        onChange={(e) => setBuffer(e.target.value)}
        className="w-full p-2 border rounded mb-4"
        placeholder="Enter buffer in percentage"
      />

      <label className="block mb-2">Ecosystem Type</label>
      <select
        value={ecosystem}
        onChange={(e) => setEcosystem(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="mangrove">Mangrove</option>
        <option value="seagrass">Seagrass</option>
        <option value="saltmarsh">Saltmarsh</option>
        <option value="forest">Forest</option>
      </select>

      <button
        onClick={handleCalculate}
        className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white py-2 rounded"
      >
        Calculate
      </button>

      {result && (
        <div className="mt-6 text-lg text-gray-800">
          <p><strong>Gross Credits:</strong> {result.grossCredits} tCO₂/year</p>
          <p><strong>Buffer Deduction:</strong> {result.bufferDeduction} tCO₂</p>
          <p><strong>Net Credits:</strong> {result.netCredits} credits/year</p>
        </div>
      )}
    </div>
    </section>
  );
}
