import bcrypt from "bcryptjs";
import Organization from "../models/organizationModel.js";
import { signToken, cookieOptions } from "../utils/token.js";
import { signupSchema, loginSchema } from "../validators/authValidator.js";

export async function signup(req, res, next) {
  try {
    const data = signupSchema.parse(req.body);

    const exists = await Organization.findOne({ email: data.email });
    if (exists) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const org = await Organization.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      description: data.description,
      passwordHash,
    });

    const token = signToken(org);
    res.cookie("token", token, cookieOptions);
    res.status(201).json({ success: true, data: org });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const data = loginSchema.parse(req.body);

    const org = await Organization.findOne({ email: data.email });
    if (!org) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }
    if (!org.isActive) {
      return res.status(403).json({ success: false, message: "Account is deactivated" });
    }

    const ok = await bcrypt.compare(data.password, org.passwordHash);
    if (!ok) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = signToken(org);
    res.cookie("token", token, cookieOptions);
    res.json({ success: true, data: org });
  } catch (err) {
    next(err);
  }
}

export async function logout(_req, res) {
  res.clearCookie("token", cookieOptions);
  res.json({ success: true, message: "Logged out" });
}

export async function me(req, res) {
  // req.user set by requireAuth middleware
  res.json({ success: true, data: req.user });
}