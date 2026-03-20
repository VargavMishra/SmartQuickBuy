import React, { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import axios from 'axios'
import ResultCard from '../components/ResultCard'

export default function Results(){
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const city = params.get('city') || 'Bangalore'
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [sort, setSort] = useState('price')

  useEffect(()=>{
    const fetch = async ()=>{
      setLoading(true)
      try{
        const res = await axios.get(`http://localhost:4000/api/search?q=${encodeURIComponent(q)}&city=${encodeURIComponent(city)}&sort=${sort}`)
        setResults(res.data.results || [])
      }catch(e){
        console.error(e)
      }finally{ setLoading(false) }
    }
    if(q) fetch()
  },[q, city, sort])

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Results for "{q}" in {city}</h2>
          <div className="flex gap-2">
            <select value={sort} onChange={(e)=>setSort(e.target.value)} className="p-2 border rounded">
              <option value="price">Price: Low to High</option>
              <option value="delivery">Fastest Delivery</option>
            </select>
            <Link to="/" className="text-sm text-indigo-600">New Search</Link>
          </div>
        </div>

        {loading ? (
          <div className="space-y-2">
            <div className="h-20 bg-gray-100 animate-pulse rounded" />
            <div className="h-20 bg-gray-100 animate-pulse rounded" />
            <div className="h-20 bg-gray-100 animate-pulse rounded" />
          </div>
        ) : (
          <div className="grid gap-4">
            {results.map((r, i) => <ResultCard key={i} item={r} />)}
          </div>
        )}
      </div>
    </div>
  )
}
