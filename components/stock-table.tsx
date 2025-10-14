"use client"

import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Pencil, Trash2, Search } from "lucide-react"
import { EditStockDialog } from "@/components/edit-stock-dialog"

type StockItem = {
  id: number
  name: string
  department: string
  quantity: number
  unit: string
  minimumStock: number
  lastUpdated: string
}

export function StockTable() {
  const [searchQuery, setSearchQuery] = useState("")
  const [editingItem, setEditingItem] = useState<StockItem | null>(null)
  const [stockItems, setStockItems] = useState<StockItem[]>([
    {
      id: 1,
      name: "Tissue Boxes",
      department: "HR",
      quantity: 5,
      unit: "boxes",
      minimumStock: 20,
      lastUpdated: "2024-01-15",
    },
    {
      id: 2,
      name: "Water Bottles",
      department: "Sales",
      quantity: 12,
      unit: "bottles",
      minimumStock: 50,
      lastUpdated: "2024-01-14",
    },
    {
      id: 3,
      name: "Paper Towels",
      department: "Kitchen",
      quantity: 3,
      unit: "rolls",
      minimumStock: 15,
      lastUpdated: "2024-01-13",
    },
    {
      id: 4,
      name: "Coffee",
      department: "Kitchen",
      quantity: 2,
      unit: "packs",
      minimumStock: 10,
      lastUpdated: "2024-01-12",
    },
    {
      id: 5,
      name: "Hand Sanitizer",
      department: "Reception",
      quantity: 4,
      unit: "bottles",
      minimumStock: 12,
      lastUpdated: "2024-01-11",
    },
    {
      id: 6,
      name: "Printer Paper",
      department: "IT",
      quantity: 45,
      unit: "reams",
      minimumStock: 30,
      lastUpdated: "2024-01-10",
    },
    {
      id: 7,
      name: "Pens",
      department: "HR",
      quantity: 120,
      unit: "pieces",
      minimumStock: 50,
      lastUpdated: "2024-01-09",
    },
    {
      id: 8,
      name: "Notebooks",
      department: "Sales",
      quantity: 35,
      unit: "pieces",
      minimumStock: 25,
      lastUpdated: "2024-01-08",
    },
  ])

  const filteredItems = stockItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.department.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleDelete = (id: number) => {
    setStockItems(stockItems.filter((item) => item.id !== id))
  }

  const handleUpdate = (updatedItem: StockItem) => {
    setStockItems(stockItems.map((item) => (item.id === updatedItem.id ? updatedItem : item)))
  }

  return (
    <>
      <div className="mb-6">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search items or departments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Current Stock</TableHead>
              <TableHead>Minimum Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredItems.map((item) => {
              const isLowStock = item.quantity < item.minimumStock
              return (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell>{item.department}</TableCell>
                  <TableCell>
                    {item.quantity} {item.unit}
                  </TableCell>
                  <TableCell>
                    {item.minimumStock} {item.unit}
                  </TableCell>
                  <TableCell>
                    {isLowStock ? (
                      <Badge variant="destructive">Low Stock</Badge>
                    ) : (
                      <Badge variant="secondary">In Stock</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{item.lastUpdated}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => setEditingItem(item)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      {editingItem && (
        <EditStockDialog
          item={editingItem}
          open={!!editingItem}
          onOpenChange={(open) => !open && setEditingItem(null)}
          onUpdate={handleUpdate}
        />
      )}
    </>
  )
}
