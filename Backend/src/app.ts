import express, { Express } from "express";
import cookieParser from "cookie-parser";
const app: Express = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.text());



app.get("/health", (_req, res) => {
  console.log("Exceuted health route");
  res.json({
    status: "ok!",
    timestamp: new Date().toISOString(),
  });
});


export { app };