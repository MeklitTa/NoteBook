import express from "express";
import router from "./src/Routes/notesRoutes.js";

import "dotenv/config";
import connectDB from "./src/config/db.js";
import rateLimiter from "./src/middleware/rateLimiter.js";
import cors from "cors";

const app = express();

await connectDB();
app.use(cors());
app.use(express.json());
app.use(rateLimiter);
app.use("/api/notes", router);

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
