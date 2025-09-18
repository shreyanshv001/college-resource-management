// src/app/api/hod/requests/pending/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'HOD' || !session.hodApproved) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const requests = await prisma.resourceRequest.findMany({
    where: { status: 'PENDING' },
    include: { resource: true, student: { select: { email: true, name: true } } },
  })
  return NextResponse.json({ requests })
}

