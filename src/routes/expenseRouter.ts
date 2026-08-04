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
router.get("/expenses/new", (req, res) => controller.showCreateForm(req, res));
router.get("/expenses/:id", (req, res) => controller.getById(req, res));
router.get("/expenses/:id/edit", (req, res) =>
	controller.showEditForm(req, res),
);

router.post("/expenses", (req, res) => controller.create(req, res));
router.post("/expenses/:id/edit", (req, res) => controller.update(req, res));
router.post("/expenses/:id/delete", (req, res) => controller.delete(req, res));

export default router;
