import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Analytics</h1>
      <Card>
        <CardHeader><CardTitle>Analytics Overview</CardTitle></CardHeader>
        <CardContent className="h-[400px] flex items-center justify-center text-muted-foreground">
          Dữ liệu analytics sẽ hiển thị khi connect với BE
        </CardContent>
      </Card>
    </div>
  )
}
