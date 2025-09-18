// src/app/api/auth/login/route.ts
import { NextResponse } from 'next/server'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { createSession } from '@/lib/auth'

const Schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export async function POST(req: Request) {
  const body = await req.json()
  const parse = Schema.safeParse(body)
  if (!parse.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 })

  const { email, password } = parse.data
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user || !user.passwordHash) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }
  const passOk = await bcrypt.compare(password, user.passwordHash)
  if (!passOk) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  if (!user.emailVerified) {
    return NextResponse.json({ error: 'Email not verified' }, { status: 403 })
  }
  if (user.role === 'HOD' && !user.hodApproved) {
    return NextResponse.json({ error: 'HOD pending admin approval' }, { status: 403 })
  }

  await createSession({
    sub: user.id,
    email: user.email,
    role: user.role,
    hodApproved: user.hodApproved,
  })

  return NextResponse.json({ ok: true })
}
