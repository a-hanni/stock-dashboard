import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle } from "lucide-react"

export function LowStockAlerts() {
  const lowStockItems = [
    { id: 1, name: "Tissue Boxes", department: "HR", current: 5, minimum: 20, unit: "boxes" },
    { id: 2, name: "Water Bottles", department: "Sales", current: 12, minimum: 50, unit: "bottles" },
    { id: 3, name: "Paper Towels", department: "Kitchen", current: 3, minimum: 15, unit: "rolls" },
    { id: 4, name: "Coffee", department: "Kitchen", current: 2, minimum: 10, unit: "packs" },
    { id: 5, name: "Hand Sanitizer", department: "Reception", current: 4, minimum: 12, unit: "bottles" },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Low Stock Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {lowStockItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
              <div className="flex-1">
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.department}</p>
              </div>
              <div className="text-right">
                <Badge variant="destructive" className="mb-1">
                  {item.current} {item.unit}
                </Badge>
                <p className="text-xs text-muted-foreground">Min: {item.minimum}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
