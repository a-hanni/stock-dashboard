"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, Package, AlertTriangle, Pencil, Trash2 } from "lucide-react"
import { EditDepartmentDialog } from "@/components/edit-department-dialog"

type Department = {
  id: number
  name: string
  manager: string
  totalItems: number
  lowStockItems: number
}

export function DepartmentCards() {
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null)
  const [departments, setDepartments] = useState<Department[]>([
    { id: 1, name: "HR", manager: "Sarah Johnson", totalItems: 8, lowStockItems: 2 },
    { id: 2, name: "Sales", manager: "Michael Chen", totalItems: 12, lowStockItems: 1 },
    { id: 3, name: "Kitchen", manager: "Emma Davis", totalItems: 15, lowStockItems: 2 },
    { id: 4, name: "IT", manager: "James Wilson", totalItems: 6, lowStockItems: 0 },
    { id: 5, name: "Reception", manager: "Lisa Anderson", totalItems: 5, lowStockItems: 1 },
    { id: 6, name: "Marketing", manager: "David Brown", totalItems: 9, lowStockItems: 0 },
  ])

  const handleDelete = (id: number) => {
    setDepartments(departments.filter((dept) => dept.id !== id))
  }

  const handleUpdate = (updatedDept: Department) => {
    setDepartments(departments.map((dept) => (dept.id === updatedDept.id ? updatedDept : dept)))
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {departments.map((dept) => (
          <Card key={dept.id}>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <CardTitle className="text-lg">{dept.name}</CardTitle>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditingDepartment(dept)}>
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleDelete(dept.id)}>
                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Manager</p>
                <p className="text-sm font-medium">{dept.manager}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Total Items</span>
                </div>
                <Badge variant="secondary">{dept.totalItems}</Badge>
              </div>
              {dept.lowStockItems > 0 && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                    <span className="text-sm text-muted-foreground">Low Stock</span>
                  </div>
                  <Badge variant="destructive">{dept.lowStockItems}</Badge>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {editingDepartment && (
        <EditDepartmentDialog
          department={editingDepartment}
          open={!!editingDepartment}
          onOpenChange={(open) => !open && setEditingDepartment(null)}
          onUpdate={handleUpdate}
        />
      )}
    </>
  )
}
