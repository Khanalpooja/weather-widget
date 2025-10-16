import React from 'react'
import { Separator } from '@/components/ui/separator'
import WeatherCard from './WeatherCard'

export default function CardsGrid({ cards, onRemove }) {
  return (
    <>
      <Separator />
      <div className="mx-auto max-w-6xl px-6 py-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(card => (
          <WeatherCard key={card.id} card={card} onRemove={onRemove} />
        ))}
      </div>
    </>
  )
}
