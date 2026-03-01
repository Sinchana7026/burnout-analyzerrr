"use client";

import { useState, FormEvent } from "react";
import { useBurnoutStore } from "@/store/useBurnoutStore";

export default function LogWork() {
  const [hours, setHours] = useState("");
  const addWorkLog = useBurnoutStore((state) => state.addWorkLog);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!hours) return;

    addWorkLog(Number(hours));
    setHours("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Log Work Hours
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="number"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className="border p-2 flex-1 rounded"
            placeholder="Enter hours"
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}