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

type Department = {
  id: number
  name: string
  manager: string
  totalItems: number
  lowStockItems: number
}

type EditDepartmentDialogProps = {
  department: Department
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdate: (department: Department) => void
}

export function EditDepartmentDialog({ department, open, onOpenChange, onUpdate }: EditDepartmentDialogProps) {
  const [formData, setFormData] = useState({
    name: department.name,
    manager: department.manager,
  })

  useEffect(() => {
    setFormData({
      name: department.name,
      manager: department.manager,
    })
  }, [department])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const updatedDepartment: Department = {
      ...department,
      name: formData.name,
      manager: formData.manager,
    }
    onUpdate(updatedDepartment)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[450px]">
        <DialogHeader>
          <DialogTitle>Edit Department</DialogTitle>
          <DialogDescription>Update the department information.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-dept-name">Department Name</Label>
              <Input
                id="edit-dept-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-manager">Manager Name</Label>
              <Input
                id="edit-manager"
                value={formData.manager}
                onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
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
