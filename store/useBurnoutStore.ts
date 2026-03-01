import { create } from "zustand";

type WorkLog = {
  hours: number;
  date: Date;
};

type StressLevel = "Low" | "Medium" | "High";

type StressLog = {
  level: StressLevel;
  date: Date;
};

type BurnoutState = {
  workLogs: WorkLog[];
  stressLogs: StressLog[];
  addWorkLog: (hours: number) => void;
  addStressLog: (level: StressLevel) => void;
  calculateRisk: () => "Low" | "Moderate" | "High";
};

export const useBurnoutStore = create<BurnoutState>()(
  (set, get) => ({
    workLogs: [],
    stressLogs: [],

    addWorkLog: (hours: number) =>
      set((state) => ({
        workLogs: [...state.workLogs, { hours, date: new Date() }],
      })),

    addStressLog: (level: StressLevel) =>
      set((state) => ({
        stressLogs: [...state.stressLogs, { level, date: new Date() }],
      })),

    calculateRisk: () => {
      const { workLogs, stressLogs } = get();

      const totalHours = workLogs.reduce(
        (sum, log) => sum + log.hours,
        0
      );

      const highStressCount = stressLogs.filter(
        (log) => log.level === "High"
      ).length;

      const avgHours =
        workLogs.length > 0 ? totalHours / workLogs.length : 0;

      const riskScore = avgHours * 2 + highStressCount * 5;

      if (riskScore < 20) return "Low";
      if (riskScore < 35) return "Moderate";
      return "High";
    },
  })
);