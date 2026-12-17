import nodemailer from "nodemailer";
import { config } from "../config/config.js";
import {
  renderOtpEmail,
  renderRegistrationConfirmationEmail,
  renderWelcomeEmail,
} from "./emailTemplates.js";

const templates = {
  otp: renderOtpEmail,
  welcome: renderWelcomeEmail,
  registrationConfirmation: renderRegistrationConfirmationEmail,
};

let transporter;

function getTransporter() {
  const credentials = [
    config.googleUser,
    config.googleClientId,
    config.googleClientSecret,
    config.googleRefreshToken,
  ];
  if (credentials.some((value) => !value)) {
    throw new Error(
      "Email is not configured. Set GOOGLE_USER, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and GOOGLE_REFRESH_TOKEN.",
    );
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        type: "OAuth2",
        user: config.googleUser,
        clientId: config.googleClientId,
        clientSecret: config.googleClientSecret,
        refreshToken: config.googleRefreshToken,
      },
    });
  }

  return transporter;
}

export async function sendEmail({ to, subject, template, data = {} }) {
  if (!to) throw new Error("A recipient email address is required");
  if (typeof subject !== "string" || !subject.trim()) {
    throw new Error("An email subject is required");
  }

  const renderTemplate = templates[template];
  if (!renderTemplate) {
    throw new Error(`Unknown email template: ${template}`);
  }

  const rendered = renderTemplate(data);

  return getTransporter().sendMail({
    from: config.emailFrom,
    to,
    subject: subject.trim(),
    html: rendered.html,
    text: rendered.text,
  });
}