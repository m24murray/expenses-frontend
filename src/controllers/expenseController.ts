import type { Request, Response } from "express";
import * as expenseApiService from "../services/expenseApiService.js";

export class ExpenseController {
	async getAll(req: Request, res: Response): Promise<void> {
		try {
			const expenses = await expenseApiService.getAllExpenses();
			res.render("pages/expenses.njk", { expenses });
		} catch (error) {
			this.renderApiError(res, error);
		}
	}

	async getById(req: Request, res: Response): Promise<void> {
		const id = Number(req.params.id);
		if (Number.isNaN(id)) {
			res.status(400).render("pages/error.njk", {
				status: 400,
				message: "Invalid expense ID",
			});
			return;
		}

		try {
			const expense = await expenseApiService.getExpenseById(id);
			res.render("pages/expense-detail.njk", { expense });
		} catch (error) {
			this.renderApiError(res, error);
		}
	}

	async showCreateForm(req: Request, res: Response): Promise<void> {
		res.render("pages/expense-form.njk");
	}

	async showEditForm(req: Request, res: Response): Promise<void> {
		const id = Number(req.params.id);
		if (Number.isNaN(id)) {
			res.status(400).render("pages/error.njk", {
				status: 400,
				message: "Invalid expense ID",
			});
			return;
		}

		try {
			const expense = await expenseApiService.getExpenseById(id);
			res.render("pages/expense-form.njk", { expense });
		} catch (error) {
			this.renderApiError(res, error);
		}
	}

	async create(req: Request, res: Response): Promise<void> {
		try {
			await expenseApiService.createExpense(req.body);
			res.redirect("/expenses");
		} catch (error) {
			this.renderApiError(res, error);
		}
	}

	async update(req: Request, res: Response): Promise<void> {
		const id = Number(req.params.id);
		if (Number.isNaN(id)) {
			res.status(400).render("pages/error.njk", {
				status: 400,
				message: "Invalid expense ID",
			});
			return;
		}

		try {
			await expenseApiService.updateExpense(id, req.body);
			res.redirect(`/expenses/${id}`);
		} catch (error) {
			this.renderApiError(res, error);
		}
	}

	async delete(req: Request, res: Response): Promise<void> {
		const id = Number(req.params.id);
		if (Number.isNaN(id)) {
			res.status(400).render("pages/error.njk", {
				status: 400,
				message: "Invalid expense ID",
			});
			return;
		}

		try {
			await expenseApiService.deleteExpense(id);
			res.redirect("/expenses");
		} catch (error) {
			this.renderApiError(res, error);
		}
	}

	private renderApiError(res: Response, error: unknown): void {
		if (error instanceof Error) {
			if (error.message.toLowerCase().includes("not found")) {
				res.status(404).render("pages/error.njk", {
					status: 404,
					message: error.message,
				});
				return;
			}

			if (error.message.toLowerCase().includes("server error")) {
				res.status(500).render("pages/error.njk", {
					status: 500,
					message: error.message,
				});
				return;
			}
		}

		res.status(500).render("pages/error.njk", {
			status: 500,
			message: "Unexpected error",
		});
	}
}
