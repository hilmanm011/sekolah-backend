import express from "express";
import cors from "cors";
import router from "./routes";
// import { environment } from "./config";

const app = express();
app.use(
  cors()
  //   cors({
  //     origin: environment.CLIENT_DOMANIN,
  //     credentials: true,
  //   })
);
app.use(express.json());

// routes
app.use("/api", router);

export default app;
