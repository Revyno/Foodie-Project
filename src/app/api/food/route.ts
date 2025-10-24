import { prisma } from "@/lib/prisma"
import { FoodType } from "@prisma/client"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")

    let foods
    if (type && Object.values(FoodType).includes(type as FoodType)) {
      foods = await prisma.food.findMany({
        where: { type: type as FoodType },
        orderBy: { createdAt: "desc" },
      })
    } else {
      foods = await prisma.food.findMany({
        orderBy: { createdAt: "desc" },
      })
    }

    return NextResponse.json({ success: true, data: foods })
  } catch (error) {
    console.error("Error fetching foods:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch foods" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, ingredients, description, type } = body

    if (!name || !ingredients || !description || !type) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const food = await prisma.food.create({
      data: {
        name,
        ingredients,
        description,
        type,
      },
    })

    return NextResponse.json({ success: true, data: food }, { status: 201 })
  } catch (error) {
    console.error("Error creating food:", error)
    return NextResponse.json({ success: false, error: "Failed to create food" }, { status: 500 })
  }
}
