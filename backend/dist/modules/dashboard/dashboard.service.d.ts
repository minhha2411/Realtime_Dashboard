export declare class DashboardService {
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
