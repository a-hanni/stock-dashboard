"use client"

import type React from "react"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type StockItem = {
  id: number
  name: string
  department: string
  quantity: number
  unit: string
  minimumStock: number
  lastUpdated: string
}

type EditStockDialogProps = {
  item: StockItem
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdate: (item: StockItem) => void
}

export function EditStockDialog({ item, open, onOpenChange, onUpdate }: EditStockDialogProps) {
  const [formData, setFormData] = useState({
    name: item.name,
    department: item.department,
    quantity: item.quantity.toString(),
    unit: item.unit,
    minimumStock: item.minimumStock.toString(),
  })

  useEffect(() => {
    setFormData({
      name: item.name,
      department: item.department,
      quantity: item.quantity.toString(),
      unit: item.unit,
      minimumStock: item.minimumStock.toString(),
    })
  }, [item])

  const departments = ["HR", "Sales", "Kitchen", "IT", "Reception", "Marketing"]
  const units = ["boxes", "bottles", "rolls", "packs", "pieces", "reams"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const updatedItem: StockItem = {
      ...item,
      name: formData.name,
      department: formData.department,
      quantity: Number.parseInt(formData.quantity),
      unit: formData.unit,
      minimumStock: Number.parseInt(formData.minimumStock),
      lastUpdated: new Date().toISOString().split("T")[0],
    }
    onUpdate(updatedItem)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Stock Item</DialogTitle>
          <DialogDescription>Update the information for this inventory item.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Item Name</Label>
              <Input
                id="edit-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-department">Department</Label>
              <Select
                value={formData.department}
                onValueChange={(value) => setFormData({ ...formData, department: value })}
                required
              >
                <SelectTrigger id="edit-department">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-quantity">Current Quantity</Label>
                <Input
                  id="edit-quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-unit">Unit</Label>
                <Select
                  value={formData.unit}
                  onValueChange={(value) => setFormData({ ...formData, unit: value })}
                  required
                >
                  <SelectTrigger id="edit-unit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {units.map((unit) => (
                      <SelectItem key={unit} value={unit}>
                        {unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-minimumStock">Minimum Stock Level</Label>
              <Input
                id="edit-minimumStock"
                type="number"
                value={formData.minimumStock}
                onChange={(e) => setFormData({ ...formData, minimumStock: e.target.value })}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
