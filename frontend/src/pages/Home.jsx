import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const [q, setQ] = useState('')
  const [city, setCity] = useState('Bangalore')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (!q) return
    navigate(`/results?q=${encodeURIComponent(q)}&city=${encodeURIComponent(city)}`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-2xl p-8 bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Smart QuickBuy</h1>
        <form onSubmit={submit} className="space-y-4">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search for products (milk, eggs...)" className="w-full p-3 border rounded" />
          <div className="flex gap-2">
            <select value={city} onChange={(e)=>setCity(e.target.value)} className="p-2 border rounded">
              <option>Bangalore</option>
              <option>Mumbai</option>
              <option>Delhi</option>
            </select>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded">Search</button>
          </div>
        </form>
      </div>
    </div>
  )
}
