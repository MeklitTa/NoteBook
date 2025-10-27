import express from "express";
import router from "./src/Routes/notesRoutes.js";
import path from "path";

import "dotenv/config";
import connectDB from "./src/config/db.js";
import rateLimiter from "./src/middleware/rateLimiter.js";
import cors from "cors";

const app = express();
const __dirname = path.resolve();

await connectDB();
if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );
}

app.use(express.json());
app.use(rateLimiter);
app.use("/api/notes", router);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  // Catch-all handler: send back React's index.html file for any non-API routes
  app.use((req, res) => {
    // Skip API routes
    if (req.path.startsWith("/api/")) {
      return res.status(404).json({ message: "API route not found" });
    }
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
  });
}
app.listen(3000, () => {
  console.log("server is running on port 3000");
});
