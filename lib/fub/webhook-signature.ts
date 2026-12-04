import { createHmac, timingSafeEqual } from "node:crypto";

export function verifyWebhookSignature(
  signature: string | null,
  rawBody: string,
  secret: string,
): boolean {
  if (!signature) return false;
  const provided = signature.startsWith("sha256=")
    ? signature.slice("sha256=".length)
    : signature;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");

  const providedBuf = Buffer.from(provided, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(providedBuf, expectedBuf);
}
