// src/app/api/student/requests/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'STUDENT') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const requests = await prisma.resourceRequest.findMany({
    where: { studentId: session.sub },
    include: {
      resource: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  const response = {
    pending: [] as any[],
    approved: [] as any[],
    rejected: [] as any[],
  }

  requests.forEach((req) => {
    const isApproved = req.status === 'ADMIN_APPROVED' || req.status === 'HOD_APPROVED'
    if (req.status === 'PENDING') {
      response.pending.push(req)
    } else if (isApproved) {
      // Format approved requests with relevant info
      response.approved.push({
        id: req.id,
        resource: req.resource,
        reason: req.reason,
        quantityRequested: req.quantityRequested,
        needByDate: req.needByDate,
        status: req.status,
        requestedAt: req.createdAt,
        hodApprovedAt: req.hodApprovedAt,
        adminApprovedAt: req.adminApprovedAt,
      })
    } else if (req.status === 'REJECTED') {
      response.rejected.push(req)
    }
  })

  return NextResponse.json(response)
}
