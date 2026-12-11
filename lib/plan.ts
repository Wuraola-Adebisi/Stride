export type Goal = "running" | "strength" | "boxing" | "performance";
export type Experience = "new" | "some" | "regular" | "advanced";
export type Availability = "1-2" | "3-4" | "5-6" | "7";

export type Assessment = {
  goal: Goal;
  experience: Experience;
  availability: Availability;
  targetDate: string;
  focus: string;
  eventFormat: string;
  currentBaseline: string;
  coachAccess: string;
  sessionLength: string;
  equipment: string;
  readiness: "clear" | "review";
  readinessNote: string;
  foodRegion: string;
  dietaryPattern: string;
  foodAvoidances: string;
};

export type Session = {
  day: string;
  name: string;
  detail: string;
  duration: string;
  category: "Training" | "Recovery" | "Skill";
};

const daySets: Record<Availability, string[]> = {
  "1-2": ["MON", "THU"],
  "3-4": ["MON", "WED", "FRI", "SUN"],
  "5-6": ["MON", "TUE", "THU", "FRI", "SAT", "SUN"],
  "7": ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
};

const programmes: Record<Goal, Record<Experience, { title: string; principle: string; sessions: Omit<Session, "day">[] }>> = {
  running: {
    new: { title: "Build your running base", principle: "Start with easy run-walk sessions. Keep the effort conversational and allow recovery between impact sessions.", sessions: [
      { name: "Easy run-walk", detail: "Alternate comfortable jogging with walking. Stop before form deteriorates.", duration: "20–25 min", category: "Training" },
      { name: "Mobility and movement", detail: "Gentle ankle, hip and thoracic mobility. No forced stretching.", duration: "10–15 min", category: "Recovery" },
      { name: "Run-walk intervals", detail: "Repeat short, relaxed jogs with walking recoveries.", duration: "20–30 min", category: "Training" },
      { name: "Foundational strength", detail: "Controlled sit-to-stands, calf raises, glute bridges and wall push-ups.", duration: "15–20 min", category: "Training" },
      { name: "Easy longer walk", detail: "Build time on feet without chasing pace or distance.", duration: "25–35 min", category: "Training" },
    ] },
    some: { title: "Develop consistent mileage", principle: "Build consistency before speed. Keep most running at an easy, conversational effort.", sessions: [
      { name: "Easy run", detail: "Comfortable aerobic running; finish feeling in control.", duration: "25–35 min", category: "Training" },
      { name: "Mobility and strength", detail: "Simple lower-body and trunk strength, with controlled technique.", duration: "20–25 min", category: "Training" },
      { name: "Steady run-walk", detail: "A slightly longer aerobic session, without all-out efforts.", duration: "30–40 min", category: "Training" },
      { name: "Recovery movement", detail: "Easy walk or gentle mobility.", duration: "10–20 min", category: "Recovery" },
      { name: "Long easy session", detail: "Increase duration conservatively and keep the effort easy.", duration: "35–50 min", category: "Training" },
    ] },
    regular: { title: "Strengthen your running routine", principle: "Maintain easy aerobic volume, add only one controlled quality stimulus, and protect recovery.", sessions: [
      { name: "Easy aerobic run", detail: "Comfortable pace with relaxed breathing.", duration: "30–45 min", category: "Training" },
      { name: "Strength training", detail: "Single-leg control, hinge, squat pattern and trunk stability.", duration: "25–35 min", category: "Training" },
      { name: "Controlled tempo blocks", detail: "Only if already accustomed to running: short controlled efforts with full easy recoveries.", duration: "30–40 min", category: "Training" },
      { name: "Recovery", detail: "Rest or easy walking.", duration: "15–20 min", category: "Recovery" },
      { name: "Long easy run", detail: "Comfortable aerobic work; avoid increasing duration and intensity together.", duration: "45–65 min", category: "Training" },
    ] },
    advanced: { title: "Refine performance and consistency", principle: "A coach should set event-specific volume and intensity from recent training history, race demands and recovery data.", sessions: [
      { name: "Easy aerobic run", detail: "Low-intensity volume guided by your established training zones.", duration: "30–50 min", category: "Training" },
      { name: "Strength maintenance", detail: "Individualised strength work with appropriate loading.", duration: "30–40 min", category: "Training" },
      { name: "Quality session", detail: "Use a coach-approved workout matched to your event and current training block.", duration: "As prescribed", category: "Training" },
      { name: "Recovery", detail: "Rest, sleep and low-load movement.", duration: "15–20 min", category: "Recovery" },
      { name: "Long aerobic session", detail: "Set duration from recent tolerated volume, not an arbitrary target.", duration: "Coach guided", category: "Training" },
    ] },
  },
  strength: {
    new: { title: "Learn the strength foundations", principle: "Prioritise movement quality, manageable loads and full recovery. No max testing is included.", sessions: [
      { name: "Full-body fundamentals A", detail: "Practice squat-to-chair, hip hinge, wall push-up and supported row patterns.", duration: "20–30 min", category: "Training" },
      { name: "Recovery walk", detail: "Comfortable movement; keep it easy.", duration: "15–20 min", category: "Recovery" },
      { name: "Full-body fundamentals B", detail: "Repeat familiar patterns with controlled range and technique.", duration: "20–30 min", category: "Training" },
      { name: "Mobility", detail: "Gentle mobility for areas that feel stiff; avoid painful ranges.", duration: "10–15 min", category: "Recovery" },
    ] },
    some: { title: "Build a repeatable strength routine", principle: "Use submaximal effort and gradual progression. Leave several good repetitions in reserve.", sessions: [
      { name: "Full-body strength A", detail: "Squat pattern, horizontal push, row and trunk stability.", duration: "30–40 min", category: "Training" },
      { name: "Easy movement", detail: "Walking or comfortable cycling.", duration: "15–25 min", category: "Recovery" },
      { name: "Full-body strength B", detail: "Hip hinge, split-stance pattern, push and pull.", duration: "30–40 min", category: "Training" },
      { name: "Mobility and recovery", detail: "Gentle mobility and a recovery check-in.", duration: "10–15 min", category: "Recovery" },
    ] },
    regular: { title: "Progress strength with intent", principle: "Balance movement patterns and manage weekly volume. Increase load only when technique and recovery are consistent.", sessions: [
      { name: "Lower-body strength", detail: "Squat and hinge patterns with individualised loading.", duration: "35–50 min", category: "Training" },
      { name: "Upper-body strength", detail: "Push, pull and shoulder control.", duration: "35–45 min", category: "Training" },
      { name: "Recovery movement", detail: "Low-intensity movement or rest.", duration: "15–20 min", category: "Recovery" },
      { name: "Full-body strength", detail: "Moderate volume across major movement patterns.", duration: "35–50 min", category: "Training" },
    ] },
    advanced: { title: "Structure performance-focused strength", principle: "Periodisation and loading targets should reflect your training age, equipment, goals and injury history.", sessions: [
      { name: "Primary strength session", detail: "Coach-programmed primary lifts and accessory work.", duration: "As programmed", category: "Training" },
      { name: "Secondary strength session", detail: "Complementary movement patterns and targeted accessories.", duration: "As programmed", category: "Training" },
      { name: "Conditioning or mobility", detail: "Select work that complements, rather than compromises, strength recovery.", duration: "As programmed", category: "Recovery" },
      { name: "Technique and recovery", detail: "Review movement quality and readiness before progressing.", duration: "20–30 min", category: "Recovery" },
    ] },
  },
  boxing: {
    new: { title: "Build boxing fundamentals safely", principle: "Begin with non-contact technique, footwork and general conditioning. Do not spar or attempt weight cuts from an app-generated plan.", sessions: [
      { name: "Footwork and stance", detail: "Learn balanced stance, guard and basic movement without contact.", duration: "15–20 min", category: "Skill" },
      { name: "Easy conditioning", detail: "Comfortable walking or low-impact aerobic work.", duration: "15–20 min", category: "Training" },
      { name: "Shadowboxing basics", detail: "Slow, controlled movement with attention to technique; stop if uncomfortable.", duration: "10–15 min", category: "Skill" },
      { name: "Recovery and mobility", detail: "Gentle mobility and rest.", duration: "10–15 min", category: "Recovery" },
    ] },
    some: { title: "Develop skill and conditioning", principle: "A qualified coach should supervise technique and determine when contact drills are appropriate.", sessions: [
      { name: "Technique practice", detail: "Coach-taught stance, guard, footwork and basic combinations.", duration: "25–35 min", category: "Skill" },
      { name: "Aerobic conditioning", detail: "Low-to-moderate intensity conditioning at a sustainable effort.", duration: "20–25 min", category: "Training" },
      { name: "Shadowboxing", detail: "Controlled rounds focused on technique, not maximal speed.", duration: "15–20 min", category: "Skill" },
      { name: "Strength foundations", detail: "General strength and trunk control.", duration: "20–25 min", category: "Training" },
    ] },
    regular: { title: "Coordinate skill, strength and recovery", principle: "Contact work, sparring and fight preparation must be planned and supervised by a qualified combat-sport coach.", sessions: [
      { name: "Coach-led technical session", detail: "Skill development and drills selected by your coach.", duration: "As coached", category: "Skill" },
      { name: "Strength and conditioning", detail: "Individualised general strength and conditioning.", duration: "30–40 min", category: "Training" },
      { name: "Technical practice", detail: "Non-contact practice or coach-approved drills.", duration: "25–35 min", category: "Skill" },
      { name: "Recovery", detail: "Rest and monitor fatigue, soreness and head-impact symptoms.", duration: "As needed", category: "Recovery" },
    ] },
    advanced: { title: "Support a coach-led fight camp", principle: "Fight camp, sparring exposure, medical clearance and weight management require qualified in-person oversight.", sessions: [
      { name: "Coach-led technical work", detail: "Follow the training plan set by your combat-sport coach.", duration: "As coached", category: "Skill" },
      { name: "Conditioning", detail: "Use only the conditioning prescription approved by your coach.", duration: "As coached", category: "Training" },
      { name: "Strength maintenance", detail: "Individualised work that complements the fight camp.", duration: "As coached", category: "Training" },
      { name: "Recovery and monitoring", detail: "Track fatigue, sleep, pain and any head-impact symptoms.", duration: "Daily", category: "Recovery" },
    ] },
  },
  performance: {
    new: { title: "Establish a training baseline", principle: "Start with consistent, low-to-moderate effort sessions. Your sport and current capacity must guide progression.", sessions: [
      { name: "Foundational movement", detail: "Practice comfortable movement patterns relevant to your sport.", duration: "20–25 min", category: "Training" },
      { name: "Easy aerobic work", detail: "Choose a familiar low-impact activity at conversational effort.", duration: "15–20 min", category: "Training" },
      { name: "Skill practice", detail: "Short, low-pressure practice of a basic sport skill.", duration: "15–20 min", category: "Skill" },
      { name: "Recovery", detail: "Rest or gentle mobility.", duration: "10–15 min", category: "Recovery" },
    ] },
    some: { title: "Build a consistent performance routine", principle: "Choose training that supports the actual sport demands; avoid adding intensity before a stable base.", sessions: [
      { name: "Sport-specific practice", detail: "Technical practice at a manageable intensity.", duration: "25–35 min", category: "Skill" },
      { name: "Strength foundations", detail: "General strength for the movement demands of your sport.", duration: "25–35 min", category: "Training" },
      { name: "Aerobic conditioning", detail: "Sustainable low-to-moderate intensity work.", duration: "20–30 min", category: "Training" },
      { name: "Recovery", detail: "Rest and gentle mobility.", duration: "10–20 min", category: "Recovery" },
    ] },
    regular: { title: "Balance sport practice and physical preparation", principle: "Use performance testing and coach feedback to target the qualities that matter for your sport.", sessions: [
      { name: "Technical practice", detail: "Sport-specific skill development.", duration: "30–45 min", category: "Skill" },
      { name: "Strength session", detail: "Strength work matched to your sport and current programme.", duration: "30–45 min", category: "Training" },
      { name: "Conditioning", detail: "A controlled conditioning session aligned with sport demands.", duration: "25–35 min", category: "Training" },
      { name: "Recovery", detail: "Rest or low-load movement.", duration: "15–20 min", category: "Recovery" },
    ] },
    advanced: { title: "Target measurable performance outcomes", principle: "Performance programming should be based on sport-specific testing, training load and recovery metrics.", sessions: [
      { name: "Technical or tactical session", detail: "Follow the sport-specific training block.", duration: "As programmed", category: "Skill" },
      { name: "Strength and power", detail: "Coach-programmed strength and power work.", duration: "As programmed", category: "Training" },
      { name: "Conditioning", detail: "Use established performance zones and recovery guidance.", duration: "As programmed", category: "Training" },
      { name: "Recovery and review", detail: "Review readiness and performance data before progression.", duration: "20–30 min", category: "Recovery" },
    ] },
  },
};

export function buildProgramme(assessment: Assessment) {
  const programme = programmes[assessment.goal][assessment.experience];
  const days = daySets[assessment.availability];
  const sessions: Session[] = days.map((day, index) => {
    if (index < programme.sessions.length) return { day, ...programme.sessions[index] };
    return { day, name: "Rest and recovery", detail: "Prioritise sleep, hydration and comfortable movement. Rest is part of the programme.", duration: "Rest", category: "Recovery" };
  });
  return { ...programme, sessions };
}

export const defaultAssessment: Assessment = {
  goal: "running",
  experience: "new",
  availability: "3-4",
  targetDate: "",
  focus: "first 5K",
  eventFormat: "",
  currentBaseline: "",
  coachAccess: "not yet",
  sessionLength: "30-45",
  equipment: "basic",
  readiness: "clear",
  readinessNote: "",
  foodRegion: "",
  dietaryPattern: "no preference",
  foodAvoidances: "",
};
