import crypto from "crypto";

/**
 * Generate a human-readable, unique registration ID.
 * Format: REG-<SLUGPART>-<6 uppercase alphanumeric>
 */
export function generateRegistrationId(eventSlug) {
  const slugPart = (eventSlug || "EVENT")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 8)
    .toUpperCase();
  const random = crypto.randomBytes(3).toString("hex").toUpperCase(); // 6 chars
  return `REG-${slugPart}-${random}`;
}