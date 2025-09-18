// src/app/api/requests/route.ts
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

const CreateSchema = z.object({
  resourceId: z.string().min(1),
  reason: z.string().min(1),
  quantityRequested: z.number().int().min(1).default(1),
  needByDate: z.string().datetime().optional(),
})

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const requests = await prisma.resourceRequest.findMany({
    where: { studentId: session.sub },
    include: { resource: true },
  })
  return NextResponse.json({ requests })
}

export async function POST(req: Request) {
  const session = await getSession()
  if (!session || session.role !== 'STUDENT') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parse = CreateSchema.safeParse(body)
  if (!parse.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    
  const { resourceId, reason, quantityRequested, needByDate } = parse.data

  const requestRec = await prisma.resourceRequest.create({
    data: {
      resourceId,
      studentId: session.sub,
      reason,
      quantityRequested,
      needByDate: needByDate ? new Date(needByDate) : undefined,
    },
  })
  return NextResponse.json({ request: requestRec })
}
