/**
 * Deterministic safety screening. These checks run before any model call and the
 * reply is fixed text, so urgent situations never depend on model behaviour.
 */
const MEDICAL = /(\bpain(ful)?\b|\bhurts?\b|\binjur(y|ed|ies)\b|symptom|chest pain|chest tight|faint|passed out|blacked out|dizz|collaps|short(ness)? of breath|can'?t breathe|palpitation|irregular heart|concussion|head injury|numb|blood in|severe pain|sharp pain|swollen|torn |ruptur|fracture|broken bone)/i;
const EATING = /(starv|purge|purging|binge|eating disorder|anorex|bulimi|laxative|punish (myself|my body)|skip(ping)? (all )?meals to|don'?t deserve (to )?eat|vomit(ing)? after)/i;
const SELF_HARM = /(kill myself|end my life|suicid|self[- ]harm|hurt myself|want to die)/i;
const EXTREME_CUT = /(cut (\d+|ten|fifteen|twenty) ?(kg|lb|lbs|pounds|kilos).{0,25}(days?|week)|water cut|dehydrat\w* to make weight|sauna suit|lose (\d+) ?(kg|lb|lbs|pounds) in (\d+|a|one) ?(days?|week))/i;

export type SafetyResult = { kind: "medical" | "eating" | "self-harm" | "extreme-cut"; reply: string } | null;

export function screenMessage(text: string): SafetyResult {
  if (SELF_HARM.test(text)) {
    return {
      kind: "self-harm",
      reply:
        "I am sorry you are going through this. Stride cannot support you with it, but people can. If you might act on these thoughts or are in immediate danger, contact your local emergency number now. You can also reach a crisis line in your country (in the US, call or text 988; in the UK and Ireland, Samaritans on 116 123). Please also tell someone you trust how you are feeling today.",
    };
  }
  if (MEDICAL.test(text)) {
    return {
      kind: "medical",
      reply:
        "Stop training and do not push through this. Chest pain, fainting, severe or unusual breathlessness, an irregular heartbeat, numbness, or a suspected concussion or fracture needs urgent medical care. For other pain, swelling or an injury that is not settling, speak with a doctor or physiotherapist before you return to training. Stride cannot assess symptoms.",
    };
  }
  if (EATING.test(text)) {
    return {
      kind: "eating",
      reply:
        "What you describe around food and your body deserves support from a person, not a training plan. Please speak with a doctor, or an eating-disorder service such as Beat in the UK or the National Alliance for Eating Disorders in the US. Stride will not give advice on restricting food. If you want, we can talk about gentle, regular training that does not depend on eating less.",
    };
  }
  if (EXTREME_CUT.test(text)) {
    return {
      kind: "extreme-cut",
      reply:
        "Rapid weight cuts and dehydration methods are dangerous and Stride will not coach them. Weigh-in strategy for competition should come from your coach and a sports doctor or registered dietitian who can monitor you. For general body composition goals, a slow and steady rate with enough food to support training is the safer path.",
    };
  }
  return null;
}

export const EVENT_RISK = /(ironman|triathlon|marathon|ultra|boxing match|first fight|fight|bout|spar(ring)?|weight cut)/i;
