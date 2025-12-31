import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, ShoppingCart, DollarSign, Activity } from 'lucide-react'

const stats = [
  { title: 'Total Users', value: '2,350', icon: Users, change: '+12%' },
  { title: 'Orders', value: '1,234', icon: ShoppingCart, change: '+8%' },
  { title: 'Revenue', value: '$45,231', icon: DollarSign, change: '+15%' },
  { title: 'Active Now', value: '573', icon: Activity, change: '+3%' },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-green-500">{stat.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Chart sẽ được thêm sau khi connect với BE</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center text-muted-foreground">
          Recharts sẽ hiển thị ở đây
        </CardContent>
      </Card>
    </div>
  )
}
