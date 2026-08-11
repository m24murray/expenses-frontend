import { Router } from "express";
import { AdminController } from "../controllers/adminController.js";

const router = Router();
const controller = new AdminController();

router.get("/admin", (req, res) => controller.getSummary(req, res));

export default router;
