
// src/app/api/hod/requests/approve/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { getSession } from '@/lib/auth'

const Schema = z.object({ requestId: z.string().min(1) })

export async function POST(req: Request) {
  const session = await getSession()
  if (!session || session.role !== 'HOD' || !session.hodApproved) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const body = await req.json()
  const parse = Schema.safeParse(body)
  if (!parse.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })

  const { requestId } = parse.data
  const updated = await prisma.resourceRequest.update({
    where: { id: requestId },
    data: { status: 'HOD_APPROVED', hodApprovedAt: new Date() },
  })
  return NextResponse.json({ request: updated })
}
