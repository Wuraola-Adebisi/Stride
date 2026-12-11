export type AthleteProfile = {
  sportBackground: string;
  currentActivity: string;
  weeklyTraining: string;
  benchmarkName: string;
  benchmarkResult: string;
  trainingEnvironment: string;
  preferredTime: string;
  averageSleep: string;
  recoveryRating: string;
  lifeDemand: string;
  constraints: string;
};

export const ATHLETE_PROFILE_KEY = "stride-athlete-profile";

export const emptyAthleteProfile: AthleteProfile = {
  sportBackground: "",
  currentActivity: "",
  weeklyTraining: "",
  benchmarkName: "",
  benchmarkResult: "",
  trainingEnvironment: "varies",
  preferredTime: "flexible",
  averageSleep: "varies / not sure",
  recoveryRating: "not sure",
  lifeDemand: "moderate",
  constraints: "",
};

export function sanitiseAthleteProfile(value: unknown): AthleteProfile {
  const input = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const clean = (key: keyof AthleteProfile, max = 240) =>
    typeof input[key] === "string" ? (input[key] as string).trim().slice(0, max) : emptyAthleteProfile[key];
  return {
    sportBackground: clean("sportBackground"),
    currentActivity: clean("currentActivity"),
    weeklyTraining: clean("weeklyTraining"),
    benchmarkName: clean("benchmarkName", 80),
    benchmarkResult: clean("benchmarkResult", 100),
    trainingEnvironment: clean("trainingEnvironment", 40),
    preferredTime: clean("preferredTime", 40),
    averageSleep: clean("averageSleep", 40),
    recoveryRating: clean("recoveryRating", 40),
    lifeDemand: clean("lifeDemand", 40),
    constraints: clean("constraints", 500),
  };
}
