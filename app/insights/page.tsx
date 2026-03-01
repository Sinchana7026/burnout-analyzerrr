"use client";

import { useBurnoutStore } from "@/store/useBurnoutStore";

export default function Insights() {
  const { workLogs, calculateRisk } = useBurnoutStore();

  const totalHours = workLogs.reduce(
    (sum, log) => sum + log.hours,
    0
  );

  const risk = calculateRisk();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Weekly Insights
        </h1>

        <p className="text-lg">Total Hours Worked: {totalHours}</p>
        <p className="text-lg font-semibold mt-2">
          Risk Level:{" "}
          <span
            className={
              risk === "Low"
                ? "text-green-500"
                : risk === "Moderate"
                ? "text-yellow-500"
                : "text-red-500"
            }
          >
            {risk}
          </span>
        </p>
      </div>
    </div>
  );
}