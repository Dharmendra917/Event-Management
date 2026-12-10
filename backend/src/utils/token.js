import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

export function signToken(org) {
  return jwt.sign(
    { id: org._id.toString(), role: org.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
}

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: true,
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};