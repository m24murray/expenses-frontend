import type { Request, Response } from "express";
import { AdminService } from "../services/adminService.js";

export class AdminController {
	private readonly adminService = new AdminService();

	async getSummary(_req: Request, res: Response): Promise<void> {
		const summary = await this.adminService.getSummary();
		res.status(200).render("pages/admin-dashboard.njk", { summary });
	}
}
