// carbonCalculator.js

// Average sequestration rates in tons CO2 per hectare per year
const sequestrationRates: IsequestrationRates = {
  mangrove: 15, // can be 10–20 depending on study
  seagrass: 7, // 5–10
  saltmarsh: 6, // 5–8
  forest: 4, // 2–5
};

export interface IsequestrationRates {
  mangrove: number;
  seagrass: number;
  saltmarsh: number;
  forest: number;
}

interface ICalcInput {
  areaHectares: number;
  ecosystem: keyof IsequestrationRates;
  bufferPercentage: number;
}

// Function to calculate carbon credits
export function calculateCarbonCredits({
  areaHectares,
  ecosystem,
  bufferPercentage = 15,
}: ICalcInput) {
  if (!sequestrationRates[ecosystem]) {
    throw new Error("Invalid ecosystem type");
  }

  // Step 1: Calculate annual carbon capture
  const rate = sequestrationRates[ecosystem];
  const carbonCaptured = areaHectares * rate;

  // Step 2: Deduct buffer (default 15%)
  const buffer = (bufferPercentage / 100) * carbonCaptured;
  const netCredits = carbonCaptured - buffer;

  return {
    ecosystem,
    area: areaHectares,
    rate,
    grossCredits: carbonCaptured,
    bufferDeduction: buffer,
    netCredits: Math.round(netCredits), // final credits per year
  };
}
