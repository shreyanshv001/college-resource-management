'use client'

import { useEffect, useState } from 'react'

type Resource = {
  id: string
  name: string
  description?: string | null
  quantity: number
}

type Request = {
  id: string
  resource: Resource
  reason: string
  quantityRequested: number
  needByDate?: string | null
  status: string
  requestedAt: string
  hodApprovedAt?: string | null
  adminApprovedAt?: string | null
  student: {
    name?: string | null
    email: string
  }
}

type HODRequestsResponse = {
  approvedCount: number
  rejectedCount: number
  approvedRequests: Request[]
  rejectedRequests: Request[]
}

export default function HodRequestsOverview() {
  const [data, setData] = useState<HODRequestsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/hod/requests/overview')
        if (!res.ok) throw new Error(`Failed to load: ${res.status}`)
        const json = await res.json()
        setData(json)
      } catch (err: any) {
        setError(err.message || 'Error fetching data')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <p className="p-6 text-center">Loading requests...</p>
  if (error) return <p className="p-6 text-center text-red-600">{error}</p>
  if (!data) return null

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold mb-4">HOD Requests Overview</h1>

      <div className="flex space-x-8 mb-6">
        <div className="rounded bg-green-200 p-4 flex-1 text-center">
          <h2 className="text-xl font-semibold">Approved Requests</h2>
          <p className="text-4xl font-bold">{data.approvedCount}</p>
        </div>
        <div className="rounded bg-red-200 p-4 flex-1 text-center">
          <h2 className="text-xl font-semibold">Rejected Requests</h2>
          <p className="text-4xl font-bold">{data.rejectedCount}</p>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Approved Requests</h2>
        {data.approvedRequests.length === 0 ? (
          <p className="text-gray-600">No approved requests.</p>
        ) : (
          <ul className="space-y-4">
            {data.approvedRequests.map((r) => (
              <li key={r.id} className="rounded border p-4 bg-green-50">
                <div className="font-bold text-lg">{r.resource.name}</div>
                <div>Student: {r.student.name || r.student.email}</div>
                <div>Quantity: {r.quantityRequested}</div>
                <div>Reason: {r.reason}</div>
                {r.needByDate && <div>Need By: {new Date(r.needByDate).toLocaleDateString()}</div>}
                <div>Approved At: {r.hodApprovedAt ? new Date(r.hodApprovedAt).toLocaleString() : 'N/A'}</div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Rejected Requests</h2>
        {data.rejectedRequests.length === 0 ? (
          <p className="text-gray-600">No rejected requests.</p>
        ) : (
          <ul className="space-y-4">
            {data.rejectedRequests.map((r) => (
              <li key={r.id} className="rounded border p-4 bg-red-50">
                <div className="font-bold text-lg">{r.resource.name}</div>
                <div>Student: {r.student.name || r.student.email}</div>
                <div>Quantity: {r.quantityRequested}</div>
                <div>Reason: {r.reason}</div>
                <div>Status: {r.status}</div>
                <div>Last Updated: {new Date(r.updatedAt).toLocaleString()}</div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
