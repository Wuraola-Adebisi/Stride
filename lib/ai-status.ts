/**
 * Single source of truth for whether the Stride Coach model path is live.
 * Public pages (About, Privacy, llms.txt) read this so the copy always matches
 * what the deployment actually does.
 */
export type AiStatus = {
  modelEnabled: boolean;
  provider: "Amazon Bedrock" | null;
  region: string | null;
  guardrailEnabled: boolean;
};

export function getAiStatus(): AiStatus {
  const modelId = process.env.BEDROCK_MODEL_ID?.trim();
  const region = (process.env.BEDROCK_REGION || process.env.AWS_REGION || "").trim();
  const modelEnabled = Boolean(modelId && region);
  return {
    modelEnabled,
    provider: modelEnabled ? "Amazon Bedrock" : null,
    region: modelEnabled ? region : null,
    guardrailEnabled: modelEnabled && Boolean(process.env.BEDROCK_GUARDRAIL_ID?.trim()),
  };
}
