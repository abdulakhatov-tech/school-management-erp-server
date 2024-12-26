import dotenv from "dotenv";

dotenv.config();

const { CLIENT_URL, MONGO_URI, PORT } = process.env;

if (!CLIENT_URL || !MONGO_URI) {
  throw new Error(
    "Required environment variables CLIENT_URL or MONGO_URI are missing."
  );
}

export default {
  CLIENT_URL,
  MONGO_URI,
  PORT: PORT || 8000,
};
