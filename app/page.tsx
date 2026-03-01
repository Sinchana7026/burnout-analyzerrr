"use client";

import Link from "next/link";
import { useBurnoutStore } from "@/store/useBurnoutStore";

export default function Home() {
  const { workLogs, stressLogs, calculateRisk } =
    useBurnoutStore();

  const risk = calculateRisk();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-10">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Burnout Dashboard
        </h1>

        <div className="space-y-2 text-lg">
          <p>Total Work Entries: {workLogs.length}</p>
          <p>Total Stress Entries: {stressLogs.length}</p>

          <p className="font-semibold text-xl">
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

        <div className="flex justify-center gap-6 mt-8">
          <Link
            href="/log-work"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Log Work
          </Link>

          <Link
            href="/log-stress"
            className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600"
          >
            Log Stress
          </Link>

          <Link
            href="/insights"
            className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900"
          >
            Insights
          </Link>
        </div>
      </div>
    </div>
  );
}