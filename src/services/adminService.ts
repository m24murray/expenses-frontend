export interface AdminSummary {
	environment: string;
	featureFlags: string[];
	pendingApprovals: number;
	totalUsers: number;
	alerts: Array<{
		title: string;
		severity: "high" | "medium" | "low";
	}>;
	recentActivity: Array<{
		user: string;
		action: string;
		time: string;
	}>;
}

export class AdminService {
	async getSummary(): Promise<AdminSummary> {
		return {
			environment: "demo",
			featureFlags: ["new-expense-flow", "csv-export"],
			pendingApprovals: 7,
			totalUsers: 42,
			alerts: [
				{ title: "2 failed receipt uploads", severity: "medium" },
				{ title: "1 policy exception pending review", severity: "high" },
			],
			recentActivity: [
				{ user: "Alice", action: "Approved expense #238", time: "09:41" },
				{ user: "Bob", action: "Exported monthly report", time: "08:57" },
				{ user: "Chris", action: "Updated approval thresholds", time: "08:21" },
			],
		};
	}
}
