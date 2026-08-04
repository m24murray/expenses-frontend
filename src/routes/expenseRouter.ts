import { Router } from "express";
import { ExpenseController } from "../controllers/expenseController.js";
import { ExpenseService } from "../services/expenseService.js";

const router = Router();
const service = new ExpenseService();
const controller = new ExpenseController(service);

router.get("/", (_req, res) => {
	res.render("pages/index.njk");
});

router.get("/expenses", (req, res) => controller.getAll(req, res));
router.get("/expenses/:id", (req, res) => controller.getById(req, res));

export default router;
