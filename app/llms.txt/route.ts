import { getAiStatus } from "@/lib/ai-status";

export const dynamic = "force-dynamic";

const HEAD = "# Stride Lab\n\n> Stride is the fitness preparation product operated by Stride Lab. Company contact: contact@usestridelab.com. Website: https://www.usestridelab.com/.\n\n## Product overview\n\nStride is a web-based fitness preparation platform. It helps people turn a physical goal, their experience and their available training time into a starting weekly training structure, then explore sport-specific preparation information and record training activity.\n\nStride is intended for people preparing for goals such as a first 5K, a longer running event, strength development, body recomposition, combat-sport fitness and improved sports performance. It is particularly relevant to beginners and people who want more structure around a fitness goal.\n\nStride is a preparation and organisation tool. It is not a medical service, a substitute for an in-person coach, or a guarantee of athletic results.\n\n## Current product features\n\n- Goal and readiness assessment covering the person's goal, experience, available days, session duration, equipment and relevant preparation context.\n- Starting weekly training structure based on assessment answers.\n- Sport-specific guides covering running, triathlon and Ironman preparation, combat sports, strength and general sports performance.\n- Stride Coach, a guidance feature for general questions about training structure, nutrition, recovery and weekly routines.\n- Food Library, a built-in catalogue with estimated nutrition information for listed foods and serving sizes.\n- Athlete profile for recording training background, schedule, environment and self-reported recovery context.\n- Training log for recording completed sessions and reviewing basic weekly activity summaries.\n\n";
const TAIL = "## Guidance and safety\n\nStride provides general fitness information and starting structures, not medical advice, diagnosis or medical clearance. Training structures must be reviewed against the individual's ability, experience, equipment, health and recovery. High-demand endurance events, triathlon and Ironman preparation, and combat-sport competition require qualified, sport-specific coaching and appropriate healthcare oversight.\n\nFood information is estimated and varies by product, recipe and serving size. It is not a personalised meal plan or clinical nutrition advice.\n\n%%PRIVACY%%## Public pages\n\n- Home: https://www.usestridelab.com/\n- About Stride Lab: https://www.usestridelab.com/about\n- How it works: https://www.usestridelab.com/#how-it-works\n- Privacy Notice: https://www.usestridelab.com/privacy\n- Terms of Use: https://www.usestridelab.com/terms\n\n## Workspace pages\n\n- Assessment: https://www.usestridelab.com/app\n- Training structure: https://www.usestridelab.com/app/plan\n- Sport guide: https://www.usestridelab.com/app/sport-guide\n- Stride Coach: https://www.usestridelab.com/app/coach\n- Food library: https://www.usestridelab.com/app/nutrition\n- Progress: https://www.usestridelab.com/app/progress\n- Athlete profile: https://www.usestridelab.com/app/profile\n";

export function GET() {
  const ai = getAiStatus();
  const aiSection = ai.modelEnabled
    ? `## Current AI and technology status

Stride Coach uses a foundation model through Amazon Bedrock${ai.region ? " (region " + ai.region + ")" : ""}${ai.guardrailEnabled ? ", with an Amazon Bedrock Guardrail applied" : ""}. A deterministic safety screen runs first: messages about chest pain, fainting, injury, disordered eating, self-harm or rapid weight cuts get a fixed reply that points to a qualified professional and are not sent to the model. If the model is unavailable the coach falls back to built-in rules-based guidance. Replies are labelled as AI-assisted, guided or safety check. Stride does not use computer vision or movement analysis, and does not train or fine-tune models on user data.

Assessment, athlete profile and training-log information is stored in browser storage. There are no user accounts or cloud-synchronised training history. Coach and food-library requests are processed by Stride's application server.

`
    : `## Current AI and technology status

Stride Coach uses deterministic, rules-based application logic behind fixed safety checks. It is not connected to an external large language model in this deployment. The application includes an Amazon Bedrock integration that is switched on by configuration and is currently off.

Assessment, athlete profile and training-log information is stored in browser storage. There are no user accounts or cloud-synchronised training history. Coach and food-library requests are processed by Stride's application server using built-in logic and a built-in food catalogue.

`;
  const privacy = ai.modelEnabled
    ? `## Privacy and data handling

Assessment, athlete profile and training-log information are saved in the browser where the person uses Stride. Coach messages and relevant context are sent to Stride's server and, unless a fixed safety reply applies, to Amazon Bedrock to generate a response. Stride does not store coach conversations on its server. Food search is handled by Stride's built-in library. See the Privacy Notice for details.

`
    : `## Privacy and data handling

Assessment, athlete profile and training-log information are saved in the browser where the person uses Stride. Coach messages and relevant context are sent to Stride's server, where a built-in rules engine selects a response. No information is sent to an external AI model provider. See the Privacy Notice for details.

`;
  const body = HEAD + aiSection + TAIL.replace("%PRIVACY%", privacy);
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
