// Photos are served from Unsplash (free licence). Swap any id here to change it site-wide.
// Each entry: Unsplash photo id, alt text, focal point for object-position.
export const media = {
  sprintStart: { id: "1698671823406-035c77ff6fcd", alt: "Runner in a yellow cap driving out of a sprint start on a red track", focus: "50% 40%" },
  stadiumRun: { id: "1502904550040-7534597429ae", alt: "Group of runners on a stadium track", focus: "50% 50%" },
  trackRunner: { id: "1461896836934-ffe607ba8211", alt: "Runner on an outdoor track", focus: "50% 45%" },
  barbell: { id: "1517836357463-d25dfeac3438", alt: "Athlete gripping a loaded barbell before a lift", focus: "50% 40%" },
  sparring: { id: "1517438322307-e67111335449", alt: "Two boxers sparring inside a gym", focus: "50% 40%" },
  football: { id: "1431324155629-1a6deb1dec8d", alt: "Players contesting the ball on a football pitch", focus: "50% 50%" },
  mealPrep: { id: "1543352632-5a4b24e4d2a6", alt: "Prepared meals of rice, vegetables and lentils in glass containers", focus: "50% 50%" },
  stretch: { id: "1542354771-435b9f200e57", alt: "Woman stretching on a path before a run", focus: "50% 50%" },
  laneNumbers: { id: "1474546652694-a33dd8161d66", alt: "Numbered starting positions on a red running track", focus: "50% 50%" },
  blueTrack: { id: "1584415942461-0b87dda9cc2b", alt: "Blue running track with white lane lines", focus: "50% 50%" },
  liftWoman: { id: "1574680096145-d05b474e2155", alt: "Woman lifting a barbell in a gym", focus: "50% 35%" },
} as const;

export type MediaKey = keyof typeof media;

export function photoUrl(id: string, width: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=70`;
}
