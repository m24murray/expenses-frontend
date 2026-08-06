import type { Request, Response } from "express";
import * as expenseApiService from "../services/expenseApiService.js";

export class ExpenseController {
	private getJwtToken(req: Request): string {
		return req.session.jwtToken ?? "";
	}

	async getAll(req: Request, res: Response): Promise<void> {
		try {
			const expenses = await expenseApiService.getAllExpenses(
				this.getJwtToken(req),
			);
			res.render("pages/expenses.njk", { expenses });
		} catch (error) {
			if (this.handleUnauthorized(req, res, error)) {
				return;
			}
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
			const expense = await expenseApiService.getExpenseById(
				id,
				this.getJwtToken(req),
			);
			res.render("pages/expense-detail.njk", { expense });
		} catch (error) {
			if (this.handleUnauthorized(req, res, error)) {
				return;
			}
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
			const expense = await expenseApiService.getExpenseById(
				id,
				this.getJwtToken(req),
			);
			res.render("pages/expense-form.njk", { expense });
		} catch (error) {
			if (this.handleUnauthorized(req, res, error)) {
				return;
			}
			this.renderApiError(res, error);
		}
	}

	async create(req: Request, res: Response): Promise<void> {
		try {
			await expenseApiService.createExpense(req.body, this.getJwtToken(req));
			res.redirect("/expenses");
		} catch (error) {
			if (this.handleUnauthorized(req, res, error)) {
				return;
			}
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
			await expenseApiService.updateExpense(id, req.body, this.getJwtToken(req));
			res.redirect(`/expenses/${id}`);
		} catch (error) {
			if (this.handleUnauthorized(req, res, error)) {
				return;
			}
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
			await expenseApiService.deleteExpense(id, this.getJwtToken(req));
			res.redirect("/expenses");
		} catch (error) {
			if (this.handleUnauthorized(req, res, error)) {
				return;
			}
			this.renderApiError(res, error);
		}
	}

	private handleUnauthorized(
		req: Request,
		res: Response,
		error: unknown,
	): boolean {
		if (error instanceof Error && error.message === "Unauthorized") {
			req.session.jwtToken = undefined;
			res.redirect("/login");
			return true;
		}

		return false;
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
