import { createHash, timingSafeEqual } from "node:crypto";

export function verifyWebhookToken(
  provided: string | null,
  secret: string,
): boolean {
  if (!provided) return false;
  const providedDigest = createHash("sha256").update(provided).digest();
  const expectedDigest = createHash("sha256").update(secret).digest();
  return timingSafeEqual(providedDigest, expectedDigest);
}
