export type ChatMessage = { role: "user" | "model"; content: string };
export type ProgressLog = { date: string; activity: string; durationMinutes: number; effort: number; notes?: string; discomfort: boolean };
export type CoachContext = { assessment: string; profile: string; progress: ProgressLog[] };
