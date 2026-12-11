import type { MediaKey } from "@/lib/media";
import type { Goal } from "@/lib/plan";

export const homeGoals: { id: Goal; title: string; detail: string; tags: string[]; photo: MediaKey }[] = [
  {
    id: "running",
    title: "Run a race",
    detail: "From a first 5K to a full marathon. Build the base before the distance, and arrive at the start line with legs that have done the work.",
    tags: ["First 5K", "10K", "Half marathon", "Marathon"],
    photo: "stadiumRun",
  },
  {
    id: "strength",
    title: "Build strength",
    detail: "Get stronger, add muscle or change body composition with a routine that still holds up in a busy week.",
    tags: ["General strength", "Muscle", "Recomposition"],
    photo: "barbell",
  },
  {
    id: "boxing",
    title: "Step into combat sport",
    detail: "Conditioning and skill practice for boxing, kickboxing and martial arts. A first bout gets pointed to a qualified coach, not a DIY fight camp.",
    tags: ["Boxing", "Kickboxing", "Martial arts"],
    photo: "sparring",
  },
  {
    id: "performance",
    title: "Play your sport better",
    detail: "Bring structure to football, basketball, cycling or swimming, with recovery planned around the sessions you already have.",
    tags: ["Football", "Basketball", "Cycling", "Swimming"],
    photo: "football",
  },
];
