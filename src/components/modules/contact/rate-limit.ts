import { createHash } from "node:crypto";

// Fixed-window limits for the contact form, counted in Upstash Redis so every serverless instance
// shares the same counts.
// Per visitor: a few messages in a short window, enough for a follow-up but not a flood.
const PER_IP_LIMIT = 3;
const PER_IP_WINDOW_SECONDS = 10 * 60;
// Site-wide: a daily cap that stays under Resend's free tier (100 emails a day).
const GLOBAL_LIMIT = 50;
const GLOBAL_WINDOW_SECONDS = 24 * 60 * 60;
const KEY_PREFIX = "contact-rate";
const REQUEST_TIMEOUT_MS = 3_000;

type RedisConfig = { url: string; token: string };

/**
 * Reads the Upstash REST credentials. Upstash's own console calls them UPSTASH_REDIS_REST_*, and
 * the Vercel Marketplace integration adds them as KV_REST_API_*, so either works.
 */
function readRedisConfig(): RedisConfig | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

/** IPs are hashed before they become Redis keys, so no raw address is stored. */
function hashIp(ip: string): string {
  return createHash("sha256").update(ip).digest("hex");
}

/** Pulls the numeric `result` at `index` out of an Upstash pipeline response. */
function readPipelineNumber(body: unknown, index: number): number | null {
  if (!Array.isArray(body)) return null;
  const entry: unknown = body[index];
  if (typeof entry !== "object" || entry === null || !("result" in entry)) return null;
  return typeof entry.result === "number" ? entry.result : null;
}

/**
 * Adds one hit to a fixed window and returns the new count. The window starts with the first hit
 * (SET ... NX sets the expiry only then), and INCR counts it, in one round trip.
 */
async function hit(config: RedisConfig, key: string, windowSeconds: number): Promise<number> {
  const response = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
    body: JSON.stringify([
      ["SET", key, "0", "EX", String(windowSeconds), "NX"],
      ["INCR", key],
    ]),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(`Upstash returned ${response.status}: ${await response.text()}`);
  }
  const count = readPipelineNumber(await response.json(), 1);
  if (count === null) throw new Error("Upstash returned an unexpected pipeline response.");
  return count;
}

/**
 * Returns false when this visitor, or the site as a whole, has sent too many messages.
 * The visitor's own limit is checked first, so a blocked sender never uses up the site-wide cap.
 *
 * If Redis isn't configured or can't be reached, the message is allowed and the problem is logged:
 * a broken limiter shouldn't take the contact form down, and Resend's own quota still applies.
 */
export async function isContactSendAllowed(ip: string): Promise<boolean> {
  const config = readRedisConfig();
  if (!config) {
    console.warn("Contact form: rate limiting is off because Upstash Redis is not configured.");
    return true;
  }

  try {
    const ipCount = await hit(config, `${KEY_PREFIX}:ip:${hashIp(ip)}`, PER_IP_WINDOW_SECONDS);
    if (ipCount > PER_IP_LIMIT) return false;

    const globalCount = await hit(config, `${KEY_PREFIX}:global`, GLOBAL_WINDOW_SECONDS);
    return globalCount <= GLOBAL_LIMIT;
  } catch (error) {
    console.error("Contact form: rate limit check failed, allowing the message.", error);
    return true;
  }
}
