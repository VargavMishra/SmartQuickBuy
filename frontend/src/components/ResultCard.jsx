import React from 'react'

export default function ResultCard({ item }){
  return (
    <div className="bg-white p-4 rounded shadow flex items-center justify-between">
      <div>
        <div className="text-lg font-medium">{item.name}</div>
        <div className="text-sm text-gray-600">{item.platform} • {item.deliveryMins} mins</div>
      </div>
      <div className="text-right">
        <div className="text-xl font-semibold">₹{item.price.toFixed(2)}</div>
        <a href={item.link} target="_blank" rel="noreferrer" className="mt-2 inline-block bg-green-600 text-white px-3 py-1 rounded">Buy Now</a>
      </div>
    </div>
  )
}
