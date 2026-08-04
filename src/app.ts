import "dotenv/config";
import express from "express";
import nunjucks from "nunjucks";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import expenseRouter from "./routes/expenseRouter";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

nunjucks.configure(
  [
    path.join(__dirname, "views"),
    path.join(__dirname, "..", "node_modules", "govuk-frontend", "dist"),
  ],
  {
    autoescape: true,
    express: app,
  }
);

app.use(
  "/assets",
  express.static(
    path.join(__dirname, "..", "node_modules", "govuk-frontend", "dist", "govuk", "assets")
  )
);

app.use(
  "/govuk-frontend.min.css",
  express.static(
    path.join(__dirname, "..", "node_modules", "govuk-frontend", "dist", "govuk", "govuk-frontend.min.css")
  )
);

app.use(
  "/govuk-frontend.min.js",
  express.static(
    path.join(__dirname, "..", "node_modules", "govuk-frontend", "dist", "govuk", "govuk-frontend.min.js")
  )
);

app.use(expenseRouter);

export default app;