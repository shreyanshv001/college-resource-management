// src/app/register/page.tsx
'use client'
import { useState } from 'react'

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'STUDENT' })
  const [message, setMessage] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const r = await fetch('/api/auth/register', { method: 'POST', body: JSON.stringify(form) })
    if (r.ok) setMessage('Registered. Check your email for OTP.')
    else setMessage('Error registering.')
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-semibold">Register</h1>
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full rounded border p-2" placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
        <input className="w-full rounded border p-2" placeholder="Email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})}/>
        <input className="w-full rounded border p-2" type="password" placeholder="Password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})}/>
        <select className="w-full rounded border p-2" value={form.role} onChange={(e)=>setForm({...form, role:e.target.value})}>
          <option value="STUDENT">Student</option>
          <option value="HOD">HOD</option>
        </select>
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Register</button>
      </form>
      <p className="mt-3 text-sm">{message}</p>
    </div>
  )
}
