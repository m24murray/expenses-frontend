export interface Expense {
	id: number;
	date: string;
	description: string;
	user: string;
	amount: string;
}

export interface CreateExpenseDto {
	date: string;
	description: string;
	user: string;
	amount: string;
}
