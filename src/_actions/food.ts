"use server"

import { prisma } from "@/lib/prisma"
import type { FoodType } from "@prisma/client"

export async function createFood(data: {
  name: string
  ingredients: string
  description: string
  type: FoodType
}) {
  try {
    const food = await prisma.food.create({
      data,
    })
    return { success: true, data: food }
  } catch (error) {
    console.error("Error creating food:", error)
    return { success: false, error: "Failed to create food" }
  }
}

export async function getAllFoods() {
  try {
    const foods = await prisma.food.findMany({
      orderBy: { createdAt: "desc" },
    })
    return { success: true, data: foods }
  } catch (error) {
    console.error("Error fetching foods:", error)
    return { success: false, error: "Failed to fetch foods" }
  }
}

export async function getFoodById(id: string) {
  try {
    const food = await prisma.food.findUnique({
      where: { id },
    })
    if (!food) {
      return { success: false, error: "Food not found" }
    }
    return { success: true, data: food }
  } catch (error) {
    console.error("Error fetching food:", error)
    return { success: false, error: "Failed to fetch food" }
  }
}

export async function updateFood(
  id: string,
  data: {
    name?: string
    ingredients?: string
    description?: string
    type?: FoodType
  },
) {
  try {
    const food = await prisma.food.update({
      where: { id },
      data,
    })
    return { success: true, data: food }
  } catch (error) {
    console.error("Error updating food:", error)
    return { success: false, error: "Failed to update food" }
  }
}

export async function deleteFood(id: string) {
  try {
    await prisma.food.delete({
      where: { id },
    })
    return { success: true }
  } catch (error) {
    console.error("Error deleting food:", error)
    return { success: false, error: "Failed to delete food" }
  }
}

export async function getFoodsByType(type: FoodType) {
  try {
    const foods = await prisma.food.findMany({
      where: { type },
      orderBy: { createdAt: "desc" },
    })
    return { success: true, data: foods }
  } catch (error) {
    console.error("Error fetching foods by type:", error)
    return { success: false, error: "Failed to fetch foods" }
  }
}
