/**
 * Small in-memory sliding-window limiter.
 * Limits are per server instance, so on serverless hosting they slow abuse but do
 * not give a global guarantee. Swap the Map for a shared store (for example
 * DynamoDB or Redis) when traffic justifies it.
 */
const buckets = new Map<string, number[]>();

export function clientKey(request: Request, scope: string) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  return `${scope}:${ip}`;
}

export function rateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) {
    buckets.set(key, recent);
    return { ok: false as const, retryAfterSeconds: Math.max(1, Math.ceil((windowMs - (now - recent[0])) / 1000)) };
  }
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 5000) {
    for (const [name, times] of buckets) if (!times.some((time) => now - time < windowMs)) buckets.delete(name);
  }
  return { ok: true as const };
}
