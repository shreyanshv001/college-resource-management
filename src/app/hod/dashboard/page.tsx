// src/app/hod/dashboard/page.tsx
'use client'
import { useEffect, useState } from 'react'

export default function HodDashboard() {
  const [requests, setRequests] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/hod/requests/pending').then(r=>r.json()).then(j=>setRequests(j.requests||[]))
  }, [])

  async function approve(id: string) {
    const r = await fetch('/api/hod/requests/approve', { method: 'POST', body: JSON.stringify({ requestId: id }) })
    if (r.ok) setRequests((x)=>x.filter((i)=>i.id!==id))
  }

  return (
    <div className="mx-auto max-w-3xl p-6 space-y-6">
      <h1 className="text-2xl font-bold">HOD Dashboard</h1>
      <div className="divide-y rounded border">
        {requests.map((r)=>(
          <div key={r.id} className="p-3">
            <div className="flex items-center justify-between">
              <div className="font-medium">{r.resource.name}</div>
              <span className="rounded bg-gray-200 px-2 py-0.5 text-xs">{r.status}</span>
            </div>
            <div className="text-sm text-gray-700">Student: {r.student.name || r.student.email}</div>
            <div className="text-sm text-gray-700">Reason: {r.reason}</div>
            <button className="mt-2 rounded bg-green-600 px-3 py-1 text-white" onClick={()=>approve(r.id)}>Approve</button>
          </div>
        ))}
        {requests.length===0 && <div className="p-3 text-sm text-gray-600">No pending requests.</div>}
      </div>
    </div>
  )
}
