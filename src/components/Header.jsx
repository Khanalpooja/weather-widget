import React from 'react'
import AddCardDialog from './AddCardDialog'

export default function Header({ onAdd }) {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-8 pb-4">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold tracking-tight">Weather Dashboard</h1>
        <AddCardDialog onAdd={onAdd} />
      </div>
    </div>
  )
}
