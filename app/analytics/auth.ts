import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "analytics_session";

/** What the cookie holds: derived from the password, so changing it signs everyone out. */
function token(password: string): Buffer {
  const secret = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? "";
  return Buffer.from(createHash("sha256").update(`${password}|${secret}`).digest("hex"));
}

const matches = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

export async function isSignedIn(): Promise<boolean> {
  const password = process.env.ANALYTICS_PASSWORD;
  // Open on your own machine; closed anywhere else until a password is set.
  if (!password) return process.env.NODE_ENV === "development";
  const value = (await cookies()).get(COOKIE)?.value ?? "";
  return matches(Buffer.from(value), token(password));
}

/** Sets the session cookie if the password is right. Call only from a Server Action. */
export async function signIn(attempt: string): Promise<boolean> {
  const password = process.env.ANALYTICS_PASSWORD;
  if (!password || !matches(token(attempt), token(password))) {
    await new Promise((resolve) => setTimeout(resolve, 1000)); // slows guessing
    return false;
  }
  (await cookies()).set(COOKIE, token(password).toString(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/analytics",
    maxAge: 30 * 24 * 60 * 60,
  });
  return true;
}
