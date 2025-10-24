"use client"

import type { Food } from "@prisma/client"
import { Button } from "@/components/ui/button"
// import { deleteFood } from "@/_actions/food"
import { deleteFood } from "@/_actions/food"
import { useState } from "react"

interface FoodCardProps {
  food: Food
  onDelete?: () => void
}

export function FoodCard({ food, onDelete }: FoodCardProps) {
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this food?")) return

    setDeleting(true)
    try {
      const result = await deleteFood(food.id)
      if (result.success) {
        onDelete?.()
      }
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="border border-border rounded-lg p-4 bg-card hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold">{food.name}</h3>
        <span className="text-xs px-2 py-1 bg-primary text-primary-foreground rounded">{food.type}</span>
      </div>

      <p className="text-sm text-muted-foreground mb-2">{food.description}</p>

      <div className="mb-4">
        <p className="text-xs font-medium text-muted-foreground">Ingredients:</p>
        <p className="text-sm">{food.ingredients}</p>
      </div>

      <div className="flex justify-between items-center text-xs text-muted-foreground mb-3">
        <span>{new Date(food.createdAt).toLocaleDateString()}</span>
      </div>

      <Button variant="destructive" size="sm" onClick={handleDelete} disabled={deleting} className="w-full">
        {deleting ? "Deleting..." : "Delete"}
      </Button>
    </div>
  )
}
