import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Users Management</h1>
      <Card>
        <CardHeader><CardTitle>Users List</CardTitle></CardHeader>
        <CardContent className="h-[400px] flex items-center justify-center text-muted-foreground">
          Danh sách users sẽ hiển thị khi connect với BE
        </CardContent>
      </Card>
    </div>
  )
}
