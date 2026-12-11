import type { Assessment } from "@/lib/plan";

export type SportIntelligence = {
  title: string;
  demand: string;
  disciplines: { name: string; purpose: string }[];
  baseline: string[];
  phases: { name: string; focus: string }[];
  oversight: string;
  avoid: string[];
};

const running: SportIntelligence = {
  title: "Road running",
  demand: "Running preparation depends on current comfortable running capacity, recent weekly exposure, event distance, terrain and the time available before race day. A first 5K and a first marathon are not interchangeable goals.",
  disciplines: [
    { name: "Easy aerobic running", purpose: "Build a sustainable aerobic base at a conversational effort." },
    { name: "Run-walk progression", purpose: "A practical entry point for people who are not yet running continuously." },
    { name: "Strength and movement", purpose: "Support general capacity, coordination and tolerance for repetitive impact." },
    { name: "Recovery", purpose: "Space impact sessions and monitor how the body responds." },
  ],
  baseline: ["Recent comfortable run or run-walk duration, not an all-out test", "Typical weekly running frequency and duration over the last month", "Any recent pain, injury or interruption to training", "Event distance, date, course profile and surface"],
  phases: [
    { name: "Establish", focus: "Build consistency and understand current tolerance before adding workload." },
    { name: "Develop", focus: "Progress event-relevant aerobic work gradually, with recovery between demanding sessions." },
    { name: "Specific preparation", focus: "Introduce event-specific duration and pacing only when the training history supports it." },
    { name: "Taper and recover", focus: "Reduce accumulated fatigue before the event; exact timing depends on distance and training history." },
  ],
  oversight: "A qualified running coach is particularly useful for marathon preparation, persistent pain, large jumps in training volume or uncertain race readiness. Seek healthcare advice for symptoms or injury concerns.",
  avoid: ["Do not jump from inactivity into high weekly mileage.", "Do not increase distance and intensity aggressively at the same time.", "Do not use a race date as proof that the distance is currently achievable."],
};

const triathlon: SportIntelligence = {
  title: "Triathlon and Ironman",
  demand: "Triathlon combines three disciplines with different technical, physiological and equipment demands. An Ironman is an extreme endurance event; it is not a beginner programme that can safely be assembled from a generic weekly template.",
  disciplines: [
    { name: "Swimming", purpose: "Develop water confidence, technique, continuous swimming capacity and open-water skills where relevant." },
    { name: "Cycling", purpose: "Build bike handling, sustainable riding capacity, equipment familiarity and fuelling practice." },
    { name: "Running", purpose: "Develop impact tolerance and running capacity, including the demands of running after cycling." },
    { name: "Transitions", purpose: "Practise safe, organised changes between disciplines under coach guidance." },
    { name: "Recovery and fuelling", purpose: "Plan adequate energy, hydration, rest and event-specific practice with qualified support." },
  ],
  baseline: ["Comfortable swim distance and whether you can swim confidently without assistance", "Recent cycling duration, terrain and access to a safe bike", "Recent comfortable run or run-walk duration", "Previous endurance training and any event history", "Event distance, date, course, climate and available training hours"],
  phases: [
    { name: "Readiness and skills", focus: "Establish water safety, bike handling, basic movement capacity and realistic time commitment." },
    { name: "Aerobic foundation", focus: "Build discipline-specific consistency under an experienced triathlon coach." },
    { name: "Progressive development", focus: "Coordinate swim, bike and run load, recovery and technique; avoid stacking hard sessions indiscriminately." },
    { name: "Event-specific preparation", focus: "Use coach-designed longer sessions, transitions, equipment checks and fuelling rehearsal." },
    { name: "Taper and race execution", focus: "Follow an individualised taper and event plan with contingency and safety planning." },
  ],
  oversight: "Professional triathlon-coach oversight is essential for Ironman preparation, especially for a novice. Open-water swimming requires appropriate supervision and water-safety planning. Discuss medical suitability with a healthcare professional before undertaking extreme endurance training.",
  avoid: ["Do not attempt open-water swimming alone.", "Do not infer Ironman readiness from general fitness or a single benchmark.", "Do not improvise high-volume swim-bike-run training or race fuelling from AI output."],
};

const combat: SportIntelligence = {
  title: "Boxing and combat sports",
  demand: "Combat sports combine technical skill, coordination, conditioning, tactical decision-making and contact exposure. Preparing for a first class is fundamentally different from preparing for a sanctioned bout.",
  disciplines: [
    { name: "Technical foundations", purpose: "Learn stance, guard, footwork, defence and basic movement from a qualified coach." },
    { name: "Non-contact practice", purpose: "Develop coordination and familiarity before any contact work." },
    { name: "General conditioning", purpose: "Build a base appropriate to the athlete's current capacity." },
    { name: "Strength and mobility", purpose: "Support general physical preparation without replacing technical coaching." },
    { name: "Recovery and head-impact monitoring", purpose: "Take symptoms seriously and follow medical guidance after any suspected head injury." },
  ],
  baseline: ["Exact sport and whether the goal is fitness, skills, or a sanctioned bout", "Coach or club access and current technical experience", "Current conditioning and strength-training background", "Competition rules, date and required medical checks, if applicable", "Any history of concussion, injury or symptoms that affect training"],
  phases: [
    { name: "Learn safely", focus: "Start with supervised fundamentals and non-contact drills." },
    { name: "Build general capacity", focus: "Develop conditioning and strength alongside technical learning." },
    { name: "Coach-led development", focus: "Progress technical complexity and any contact exposure only when the coach judges it appropriate." },
    { name: "Competition preparation", focus: "A qualified coach and relevant medical professionals determine fight-camp structure, sparring and competition readiness." },
  ],
  oversight: "A qualified combat-sport coach must supervise technical progression, sparring and bout preparation. Medical professionals should assess relevant injuries and head-impact symptoms. Stride does not provide fight clearance.",
  avoid: ["No unsupervised sparring or contact progression.", "No dehydration, rapid weight-loss or weight-cut instructions.", "Stop activity and seek urgent medical assessment for suspected concussion or serious symptoms."],
};

const strength: SportIntelligence = {
  title: "Strength and body composition",
  demand: "Strength goals depend on training history, movement skill, equipment, recovery and the outcome being pursued. Body composition is not the same as scale weight, and an appropriate plan does not require an app to prescribe an ideal body weight.",
  disciplines: [
    { name: "Movement skill", purpose: "Learn repeatable squat, hinge, push, pull, carry and trunk-control patterns." },
    { name: "Progressive resistance", purpose: "Use manageable loading and progression based on technique and recovery." },
    { name: "Aerobic health", purpose: "Include appropriate cardiovascular activity without undermining recovery." },
    { name: "Nutrition and recovery", purpose: "Support training with adequate energy, balanced meals and sleep." },
  ],
  baseline: ["Current routine and recent consistency", "Available equipment and access to instruction", "Movements that are familiar and comfortable", "Primary outcome: strength, muscle development, general fitness or body recomposition", "Relevant injury or health considerations"],
  phases: [
    { name: "Movement foundations", focus: "Learn technique and establish a repeatable routine without maximal testing." },
    { name: "Build consistency", focus: "Practise key movement patterns and understand how the body responds." },
    { name: "Progress deliberately", focus: "Adjust training volume or resistance only when technique and recovery are stable." },
    { name: "Review outcomes", focus: "Use multiple relevant indicators, not scale weight alone, to review progress." },
  ],
  oversight: "A qualified strength coach can assess technique and individualise loading. A registered dietitian or sports dietitian can support nutrition needs, especially where medical conditions or disordered-eating concerns are present.",
  avoid: ["Do not prescribe an ideal weight from height alone.", "Do not use maximal lifts as a beginner baseline.", "Do not pursue aggressive restriction or train through pain."],
};

const performance: SportIntelligence = {
  title: "Sport performance",
  demand: "Team and individual sports have distinct movement, skill, energy-system and tactical demands. A useful preparation process starts by identifying the actual sport, position or event rather than applying a generic fitness split.",
  disciplines: [
    { name: "Technical practice", purpose: "Develop the sport-specific skills that determine performance." },
    { name: "Physical preparation", purpose: "Build strength, speed, mobility and conditioning relevant to the sport." },
    { name: "Tactical understanding", purpose: "Practise decision-making and game or event situations." },
    { name: "Recovery", purpose: "Balance training, competition, school or work and rest." },
  ],
  baseline: ["Exact sport, position, event or performance outcome", "Current training and competition schedule", "Coach feedback and any existing performance measures", "Recent training history and recovery constraints", "Facilities, equipment and team access"],
  phases: [
    { name: "Understand demands", focus: "Identify the physical, technical and tactical requirements of the chosen sport." },
    { name: "Establish baseline", focus: "Use appropriate, safe measures selected with a coach; do not perform maximal tests just to complete a profile." },
    { name: "Develop qualities", focus: "Prioritise the qualities most relevant to the sport and current athlete needs." },
    { name: "Integrate and review", focus: "Coordinate physical preparation with team practice, competition and recovery." },
  ],
  oversight: "Sport-specific coaches should guide technical, tactical and competition preparation. Strength and conditioning professionals can help translate sport demands into physical preparation.",
  avoid: ["Do not assume one conditioning plan fits every sport or position.", "Do not add extra workload without accounting for team practice and competition.", "Do not treat generic fitness benchmarks as proof of sport readiness."],
};

export function getSportIntelligence(assessment: Assessment): SportIntelligence {
  const focus = assessment.focus.toLowerCase();
  if (focus.includes("ironman") || focus.includes("triathlon")) return triathlon;
  if (assessment.goal === "boxing" || focus.includes("boxing") || focus.includes("kickboxing") || focus.includes("martial")) return combat;
  if (assessment.goal === "running" || focus.includes("5k") || focus.includes("10k") || focus.includes("marathon")) return running;
  if (assessment.goal === "strength" || focus.includes("strength") || focus.includes("muscle") || focus.includes("recomposition")) return strength;
  return performance;
}
