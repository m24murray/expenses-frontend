import "dotenv/config";
import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import nunjucks from "nunjucks";
import expenseRouter from "./routes/expenseRouter";
import adminRouter from "./routes/adminRouter";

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
	},
);

app.use(
	"/assets",
	express.static(
		path.join(
			__dirname,
			"..",
			"node_modules",
			"govuk-frontend",
			"dist",
			"govuk",
			"assets",
		),
	),
);

app.use(
	"/govuk-frontend.min.css",
	express.static(
		path.join(
			__dirname,
			"..",
			"node_modules",
			"govuk-frontend",
			"dist",
			"govuk",
			"govuk-frontend.min.css",
		),
	),
);

app.use(
	"/govuk-frontend.min.js",
	express.static(
		path.join(
			__dirname,
			"..",
			"node_modules",
			"govuk-frontend",
			"dist",
			"govuk",
			"govuk-frontend.min.js",
		),
	),
);

app.use(express.urlencoded({ extended: true }));

app.use(expenseRouter);
app.use(adminRouter);

export default app;
