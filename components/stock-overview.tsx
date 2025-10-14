import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, AlertTriangle, Building2 } from "lucide-react"

export function StockOverview() {
  const stats = [
    {
      title: "Total Items",
      value: "24",
      icon: Package,
      description: "Across all departments",
    },
    {
      title: "Low Stock Items",
      value: "5",
      icon: AlertTriangle,
      description: "Need reordering",
      alert: true,
    },
    {
      title: "Departments",
      value: "6",
      icon: Building2,
      description: "Active departments",
    },
  ]

  return (
    <>
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <Icon className={`h-4 w-4 ${stat.alert ? "text-destructive" : "text-muted-foreground"}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${stat.alert ? "text-destructive" : ""}`}>{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        )
      })}
    </>
  )
}
