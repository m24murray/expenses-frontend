import axios from "axios";
import apiClient from "../config/apiClient.js";
import type { CreateExpenseDto, Expense } from "../models/expense.js";

function authHeaders(token: string): { Authorization: string } {
	return { Authorization: `Bearer ${token}` };
}

export async function getAllExpenses(token: string): Promise<Expense[]> {
	try {
		const response = await apiClient.get<Expense[]>("/expenses", {
			headers: authHeaders(token),
		});
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("No expenses found");
			if (status === 401) throw new Error("Unauthorized");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}

export async function getExpenseById(id: number, token: string): Promise<Expense> {
	try {
		const response = await apiClient.get<Expense>(`/expenses/${id}`, {
			headers: authHeaders(token),
		});
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("Expense not found");
			if (status === 401) throw new Error("Unauthorized");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}

export async function createExpense(
	expense: CreateExpenseDto,
 	token: string,
): Promise<Expense> {
	try {
		const response = await apiClient.post<Expense>("/expenses", expense, {
			headers: authHeaders(token),
		});
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("Expenses endpoint not found");
			if (status === 401) throw new Error("Unauthorized");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}

export async function updateExpense(
	id: number,
	expense: CreateExpenseDto,
 	token: string,
): Promise<Expense> {
	try {
		const response = await apiClient.put<Expense>(`/expenses/${id}`, expense, {
			headers: authHeaders(token),
		});
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("Expense not found");
			if (status === 401) throw new Error("Unauthorized");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}

export async function deleteExpense(id: number, token: string): Promise<void> {
	try {
		await apiClient.delete(`/expenses/${id}`, {
			headers: authHeaders(token),
		});
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("Expense not found");
			if (status === 401) throw new Error("Unauthorized");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}
