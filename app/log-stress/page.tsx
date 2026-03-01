"use client";

import { useState, FormEvent } from "react";
import { useBurnoutStore } from "@/store/useBurnoutStore";

export default function LogStress() {
  const [level, setLevel] = useState<"Low" | "Medium" | "High">("Low");
  const addStressLog = useBurnoutStore((state) => state.addStressLog);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addStressLog(level);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Log Stress Level
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-3">
          <select
            value={level}
            onChange={(e) =>
              setLevel(e.target.value as "Low" | "Medium" | "High")
            }
            className="border p-2 flex-1 rounded"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}