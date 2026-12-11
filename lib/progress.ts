export type TrainingEntry = {
  id: string;
  date: string;
  activity: string;
  durationMinutes: number;
  effort: number;
  notes: string;
  discomfort: boolean;
};

export const PROGRESS_STORAGE_KEY = "stride-training-log";

export function getWeekStart(date: Date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const day = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - day);
  return start;
}

export function getWeeklyReview(entries: TrainingEntry[], now = new Date()) {
  const start = getWeekStart(now);
  const previousStart = new Date(start);
  previousStart.setDate(previousStart.getDate() - 7);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);

  const current = entries.filter((entry) => {
    const date = new Date(entry.date + "T12:00:00");
    return date >= start && date < end;
  });
  const previous = entries.filter((entry) => {
    const date = new Date(entry.date + "T12:00:00");
    return date >= previousStart && date < start;
  });

  const minutes = current.reduce((total, entry) => total + entry.durationMinutes, 0);
  const previousMinutes = previous.reduce((total, entry) => total + entry.durationMinutes, 0);
  const averageEffort = current.length
    ? Math.round((current.reduce((total, entry) => total + entry.effort, 0) / current.length) * 10) / 10
    : 0;

  return {
    current,
    previous,
    sessions: current.length,
    minutes,
    averageEffort,
    previousMinutes,
    minutesChange: previousMinutes ? Math.round(((minutes - previousMinutes) / previousMinutes) * 100) : null,
    discomfortCount: current.filter((entry) => entry.discomfort).length,
    highEffortCount: current.filter((entry) => entry.effort >= 9).length,
  };
}

export function getProgressInsights(entries: TrainingEntry[], now = new Date()) {
  const review = getWeeklyReview(entries, now);
  const insights: { title: string; detail: string; tone: "neutral" | "caution" }[] = [];

  if (review.discomfortCount > 0) {
    insights.push({
      title: "Discomfort was reported",
      detail: "You marked discomfort in a recent session. Avoid using this log to decide whether it is safe to continue. Pause the activity that causes symptoms and seek advice from a qualified healthcare professional, especially if symptoms persist or worsen.",
      tone: "caution",
    });
  }
  if (review.highEffortCount > 0) {
    insights.push({
      title: "Very hard effort recorded",
      detail: `${review.highEffortCount} session(s) were rated 9 or 10 out of 10. Review whether recovery, sleep and overall demands are manageable before your next demanding session.`,
      tone: "caution",
    });
  }
  if (review.sessions === 0) {
    insights.push({
      title: "Start with a record",
      detail: "Log your next session, including an easy or skill-focused session. A useful review starts with consistent records, not a performance target.",
      tone: "neutral",
    });
  } else {
    insights.push({
      title: "Consistency is the useful signal",
      detail: `You recorded ${review.sessions} session(s) and ${review.minutes} minutes this week. Use the notes and effort ratings alongside the totals; more training is not automatically better.`,
      tone: "neutral",
    });
  }
  if (review.minutesChange !== null && review.minutesChange > 20) {
    insights.push({
      title: "Weekly duration increased",
      detail: `Recorded duration is ${review.minutesChange}% higher than last week. This comparison is descriptive, not a validated safe-load threshold. Review how you felt and avoid making another increase based on the percentage alone.`,
      tone: "caution",
    });
  }

  return insights;
}
