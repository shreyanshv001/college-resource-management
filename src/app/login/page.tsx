// src/app/login/page.tsx
'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const router = useRouter()

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const r = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
    if (r.ok) {
      // naive redirect; admin can go to /admin/dashboard, HOD to /hod/dashboard, student to /student
      const me = await fetch('/api/me')
      const j = await me.json()
      if (j.role === 'ADMIN') router.push('/admin/dashboard')
      else if (j.role === 'HOD') router.push('/hod/dashboard')
      else router.push('/student')
    } else {
      const j = await r.json().catch(() => ({}))
      setMessage(j.error || 'Login failed')
    }
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-semibold">Login</h1>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full rounded border p-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input className="w-full rounded border p-2" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Login</button>
      </form>
      <p className="mt-3 text-sm text-red-600">{message}</p>
    </div>
  )
}
