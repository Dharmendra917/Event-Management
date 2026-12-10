import jwt from "jsonwebtoken";
import Organization from "../models/organizationModel.js";
import { config } from "../config/config.js";

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    const payload = jwt.verify(token, config.jwtSecret);
    const org = await Organization.findById(payload.id);
    if (!org) {
      return res.status(401).json({ success: false, message: "User not found" });
    }
    if (!org.isActive) {
      return res.status(403).json({ success: false, message: "Account deactivated" });
    }

    req.user = org;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: "Forbidden" });
    }
    next();
  };
}