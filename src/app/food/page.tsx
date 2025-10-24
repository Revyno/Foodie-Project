"use client"

import { useEffect, useState } from "react"
import type { Food } from "@prisma/client"
// import { FoodForm } from "@/components/food-form"
import { FoodForm } from "@/components/food-form"
import { FoodTable } from "@/components/food-table"
import { Button } from "@/components/ui/button"

export default function FoodPage() {
  const [foods, setFoods] = useState<Food[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<"all" | "fresh" | "uph">("all")

  const fetchFoods = async () => {
    setLoading(true)
    try {
      const url = filter === "all" ? "/api/food" : `/api/food?type=${filter}`
      const response = await fetch(url)
      const result = await response.json()
      if (result.success) {
        setFoods(result.data)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFoods()
  }, [filter])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Food Management</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Add New Food</h2>
              <FoodForm onSuccess={fetchFoods} />
            </div>
          </div>

          {/* Foods List Section */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Foods</h2>
                <div className="flex gap-2">
                  <Button variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
                    All
                  </Button>
                  <Button
                    variant={filter === "fresh" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter("fresh")}
                  >
                    Fresh
                  </Button>
                  <Button variant={filter === "uph" ? "default" : "outline"} size="sm" onClick={() => setFilter("uph")}>
                    UPH
                  </Button>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading...</div>
              ) : (
                <FoodTable foods={foods} onRefresh={fetchFoods} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
