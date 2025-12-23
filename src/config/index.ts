export const environment = {
  NODE_ENV: process.env.NODE_ENV || "development",
  DATABASE_URL: process.env.DATABASE_URL || "",
  PORT: process.env.PORT || 4000,
  JWT_SECRET: process.env.JWT_SECRET || "supersecret",
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || "superrefreshsecret",
  CLIENT_DOMANIN: process.env.CLIENT_DOMANIN || "http://localhost:3000",
};
