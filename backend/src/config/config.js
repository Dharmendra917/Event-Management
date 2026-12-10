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



export const config = {
  port: process.env.PORT,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  clientUrl: process.env.CLIENT_URL,
  uploadDir: process.env.UPLOAD_DIR,
};
