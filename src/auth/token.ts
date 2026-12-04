import { createHash, timingSafeEqual } from "node:crypto";
import { config } from "../config.js";

export function isValidAccessToken(token: string): boolean {
  const provided = createHash("sha256").update(token).digest();
  const expected = createHash("sha256").update(config.authToken).digest();
  return timingSafeEqual(provided, expected);
}
