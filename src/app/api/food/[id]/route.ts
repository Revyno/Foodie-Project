import { prisma } from "@/lib/prisma"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const food = await prisma.food.findUnique({
      where: { id },
    })

    if (!food) {
      return NextResponse.json({ success: false, error: "Food not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: food })
  } catch (error) {
    console.error("Error fetching food:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch food" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await request.json()
    const { name, ingredients, description, type } = body

    const food = await prisma.food.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(ingredients && { ingredients }),
        ...(description && { description }),
        ...(type && { type }),
      },
    })

    return NextResponse.json({ success: true, data: food })
  } catch (error) {
    console.error("Error updating food:", error)
    return NextResponse.json({ success: false, error: "Failed to update food" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.food.delete({
      where: { id },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting food:", error)
    return NextResponse.json({ success: false, error: "Failed to delete food" }, { status: 500 })
  }
}
