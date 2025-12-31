import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
    getStats(): Promise<{
        totalUsers: number;
        totalOrders: number;
        totalRevenue: number;
        activeUsers: number;
        growthRate: {
            users: number;
            orders: number;
            revenue: number;
        };
    }>;
}
