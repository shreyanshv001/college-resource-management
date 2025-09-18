// src/app/student/layout.tsx
import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import type { ReactNode } from 'react'

export default async function StudentLayout({ children }: { children: ReactNode }) {
  const session = await getSession()
  if (!session || session.role !== 'STUDENT') {
    redirect('/login')
  }
  return <>{children}</>
}
// 

