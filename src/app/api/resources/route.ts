// src/app/api/resources/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma' 
export async function GET() {
  const resources = await prisma.resource.findMany()
  return NextResponse.json({ resources })
}
