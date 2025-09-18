// src/app/api/admin/hods/pending/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

export async function GET() {
  const session = await getSession()
  if (!session || session.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const hods = await prisma.user.findMany({
    where: { role: 'HOD', hodApproved: false, emailVerified: { not: null } },
    select: { id: true, email: true, name: true, createdAt: true },
  })
  return NextResponse.json({ hods })
}
