// src/app/api/admin/hods/approve/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'
import { getSession } from '@/lib/auth'

const Schema = z.object({ hodId: z.string().min(1) })

export async function POST(req: Request) {
  const session = await getSession()
  if (!session || session.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const parse = Schema.safeParse(body)
  if (!parse.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })

  const { hodId } = parse.data
  await prisma.user.update({
    where: { id: hodId },
    data: { hodApproved: true },
  })
  return NextResponse.json({ ok: true })
}
