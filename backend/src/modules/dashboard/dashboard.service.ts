import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {
  async getStats() {
    // Mock data - Replace with real data from DB
    return {
      totalUsers: 1250,
      totalOrders: 856,
      totalRevenue: 45680,
      activeUsers: 342,
      growthRate: {
        users: 12.5,
        orders: 8.3,
        revenue: 15.7,
      },
    };
  }
}
