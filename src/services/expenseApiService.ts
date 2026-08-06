import axios from "axios";
import apiClient from "../config/apiClient.js";
import type { CreateExpenseDto, Expense } from "../models/expense.js";

export async function getAllExpenses(): Promise<Expense[]> {
	try {
		const response = await apiClient.get<Expense[]>("/expenses");
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("No expenses found");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}

export async function getExpenseById(id: number): Promise<Expense> {
	try {
		const response = await apiClient.get<Expense>(`/expenses/${id}`);
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("Expense not found");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}

export async function createExpense(
	expense: CreateExpenseDto,
): Promise<Expense> {
	try {
		const response = await apiClient.post<Expense>("/expenses", expense);
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("Expenses endpoint not found");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}

export async function updateExpense(
	id: number,
	expense: CreateExpenseDto,
): Promise<Expense> {
	try {
		const response = await apiClient.put<Expense>(`/expenses/${id}`, expense);
		return response.data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("Expense not found");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}

export async function deleteExpense(id: number): Promise<void> {
	try {
		await apiClient.delete(`/expenses/${id}`);
	} catch (error) {
		if (axios.isAxiosError(error)) {
			const status = error.response?.status;
			if (status === 404) throw new Error("Expense not found");
			if (status === 500) throw new Error("Backend server error");
		}
		throw error;
	}
}
