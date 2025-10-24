"use client"

import type React from "react"

import { createFood } from "../_actions/food"
import type { FoodType } from "@prisma/client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface FoodFormProps {
  onSuccess?: () => void
}

export function FoodForm({ onSuccess }: FoodFormProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    ingredients: "",
    description: "",
    type: "fresh" as FoodType,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await createFood(formData)
      if (result.success) {
        setFormData({
          name: "",
          ingredients: "",
          description: "",
          type: "fresh",
        })
        onSuccess?.()
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Food Name</label>
        <Input
          type="text"
          placeholder="Enter food name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Ingredients</label>
        <Input
          type="text"
          placeholder="Enter ingredients (comma separated)"
          value={formData.ingredients}
          onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          placeholder="Enter food description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-3 py-2 border border-input rounded-md"
          rows={4}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Type</label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value as FoodType })}
          className="w-full px-3 py-2 border border-input rounded-md"
        >
          <option value="fresh">Fresh</option>
          <option value="uph">UPH</option>
        </select>
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Creating..." : "Create Food"}
      </Button>
    </form>
  )
}
