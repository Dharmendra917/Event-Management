import dotenv from "dotenv";
dotenv.config();

if (!process.env.PORT) {
  throw new Error("PORT is not set in the environment");
}

if (!process.env.NODE_ENV) {
  throw new Error("NODE_ENV is not set in the environment");
}

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI is not set in the environment");
}

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not set in the environment");
}

if (!process.env.JWT_EXPIRES_IN) {
  throw new Error("JWT_EXPIRES_IN is not set in the environment");
}

if (!process.env.CLIENT_URL) {
  throw new Error("CLIENT_URL is not set in the environment");
}

if (!process.env.UPLOAD_DIR) {
  throw new Error("UPLOAD_DIR is not set in the environment");
}

if (!process.env.IMAGEKIT_PUBLIC_KEY) {
  throw new Error("IMAGEKIT_PUBLIC_KEY is required when using ImageKit");
}

if (!process.env.IMAGEKIT_PRIVATE_KEY) {
  throw new Error("IMAGEKIT_PRIVATE_KEY is required when using ImageKit");
}

if (!process.env.IMAGEKIT_URL_ENDPOINT) {
  throw new Error("IMAGEKIT_URL_ENDPOINT is required when using ImageKit");
}

if (
  process.env.GOOGLE_USER ||
  process.env.GOOGLE_CLIENT_ID ||
  process.env.GOOGLE_CLIENT_SECRET ||
  process.env.GOOGLE_REFRESH_TOKEN ||
  process.env.EMAIL_FROM
) {
  if (!process.env.GOOGLE_USER?.trim()) {
    throw new Error("GOOGLE_USER is required for email configuration");
  }
  if (!process.env.GOOGLE_CLIENT_ID?.trim()) {
    throw new Error("GOOGLE_CLIENT_ID is required for email configuration");
  }
  if (!process.env.GOOGLE_CLIENT_SECRET?.trim()) {
    throw new Error("GOOGLE_CLIENT_SECRET is required for email configuration");
  }
  if (!process.env.GOOGLE_REFRESH_TOKEN?.trim()) {
    throw new Error("GOOGLE_REFRESH_TOKEN is required for email configuration");
  }
}

export const config = {
  port: process.env.PORT,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  clientUrl: process.env.CLIENT_URL,
  uploadDir: process.env.UPLOAD_DIR,
  imagekitPublicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  imagekitPrivateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  imagekitUrlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
  googleUser: process.env.GOOGLE_USER,
  googleClientId: process.env.GOOGLE_CLIENT_ID,
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
  googleRefreshToken: process.env.GOOGLE_REFRESH_TOKEN,
  emailFrom: process.env.EMAIL_FROM,
};
