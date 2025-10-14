import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock } from "lucide-react"

export function RecentActivity() {
  const activities = [
    { id: 1, action: "Added", item: "Tissue Boxes", quantity: 50, department: "HR", time: "2 hours ago" },
    { id: 2, action: "Removed", item: "Water Bottles", quantity: 24, department: "Sales", time: "4 hours ago" },
    { id: 3, action: "Updated", item: "Coffee", quantity: 5, department: "Kitchen", time: "5 hours ago" },
    { id: 4, action: "Added", item: "Hand Sanitizer", quantity: 20, department: "Reception", time: "1 day ago" },
    { id: 5, action: "Removed", item: "Paper Towels", quantity: 10, department: "Kitchen", time: "1 day ago" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 border-b pb-3 last:border-0 last:pb-0">
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium">{activity.action}</span> {activity.quantity}x{" "}
                  <span className="font-medium">{activity.item}</span>
                </p>
                <p className="text-xs text-muted-foreground">{activity.department}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
