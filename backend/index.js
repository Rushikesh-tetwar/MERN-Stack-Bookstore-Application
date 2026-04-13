import express from "express";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import cors from "cors";
import connectDB from "./DB/dbconfig.js";
import router from "./router/route.js";

//loading env variable
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

connectDB();

app.use(cors());
app.use(express.json());

// content security  policy
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "font-src 'self' data: https://fonts.gstatic.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "script-src 'self'",
      "img-src 'self' data:",
      "connect-src 'self'",
    ].join("; ")
  );
  next();
});

app.use("/api", router);

if (process.env.NODE_ENV == "production") {
  const buildPath = path.resolve(__dirname, "../frontend/dist");
  app.use(express.static(buildPath));
  app.use((req, res) => {
    res.sendFile(path.resolve(buildPath, "index.html"));
  });
} else {
  app.get("/.*/", (req, res) => {
    return res.send("everything is fine");
  });
}

app.listen(PORT, () => {
  console.log(`server is running at port http://localhost:${PORT}`);
});
