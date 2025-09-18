// src/app/api/hod/requests/overview/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'HOD' || !session.hodApproved) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Find requests where HOD approved or rejected (assuming rejection is tracked by status REJECTED and hodApprovedAt present)
  const approvedRequests = await prisma.resourceRequest.findMany({
    where: { status: 'HOD_APPROVED' },
    include: { resource: true, student: { select: { name: true, email: true } } },
    orderBy: { hodApprovedAt: 'desc' },
  })

  const rejectedRequests = await prisma.resourceRequest.findMany({
    where: { status: 'REJECTED' },
    include: { resource: true, student: { select: { name: true, email: true } } },
    orderBy: { updatedAt: 'desc' },
  })

  return NextResponse.json({
    approvedCount: approvedRequests.length,
    rejectedCount: rejectedRequests.length,
    approvedRequests,
    rejectedRequests,
  })
}
