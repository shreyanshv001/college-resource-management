// src/app/api/admin/resources/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { getSession } from '@/lib/auth'

const CreateSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  quantity: z.number().int().min(0).default(0),
})

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const resources = await prisma.resource.findMany()
  return NextResponse.json({ resources })
}

export async function POST(req: Request) {
  const session = await getSession()
  if (!session || session.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parse = CreateSchema.safeParse(body)
  if (!parse.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  const { name, description, quantity } = parse.data

  const resource = await prisma.resource.create({
    data: { name, description, quantity, createdByAdminId: session.sub },
  })
  return NextResponse.json({ resource })
}
