// src/app/api/admin/requests/approve/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { getSession } from '@/lib/auth'

const Schema = z.object({ requestId: z.string().min(1) })

export async function POST(req: Request) {
  const session = await getSession()
  if (!session || session.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parse = Schema.safeParse(body)
  if (!parse.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })

  const { requestId } = parse.data
  const reqRec = await prisma.resourceRequest.findUnique({ where: { id: requestId } })
  if (!reqRec) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  // Require HOD approval before final admin approval (configurable)
  if (reqRec.status !== 'HOD_APPROVED') {
    return NextResponse.json({ error: 'HOD approval required first' }, { status: 409 })
  }

  const updated = await prisma.resourceRequest.update({
    where: { id: requestId },
    data: { status: 'ADMIN_APPROVED', adminApprovedAt: new Date() },
  })

  // Optionally decrement quantity
  await prisma.resource.update({
    where: { id: reqRec.resourceId },
    data: { quantity: { decrement: reqRec.quantityRequested } },
  })

  return NextResponse.json({ request: updated })
}
