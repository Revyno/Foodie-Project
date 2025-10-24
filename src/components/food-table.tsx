"use client"

import type { Food } from "@prisma/client"
import { FoodCard } from "./food-card"

interface FoodTableProps {
  foods: Food[]
  onRefresh?: () => void
}

export function FoodTable({ foods, onRefresh }: FoodTableProps) {
  if (foods.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No foods found. Create one to get started!</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} onDelete={onRefresh} />
      ))}
    </div>
  )
}
