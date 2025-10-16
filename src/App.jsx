import React, { useState } from 'react'
import Header from './components/Header'
import CardsGrid from './components/CardsGrid'

// each card: { id, location, units, data, loading, error }
export default function App() {
  const [cards, setCards] = useState([
    { id: crypto.randomUUID(), location: 'Chicago, IL', units: 'C' },
    { id: crypto.randomUUID(), location: 'New York, NY', units: 'C' },
    { id: crypto.randomUUID(), location: 'Seattle, WA', units: 'C' },
  ])

  function removeCard(id) {
    setCards(prev => prev.filter(card => card.id !== id))
  }

  function addCard({ city, units }) {
    if (!city.trim()) return
    const id = crypto.randomUUID()
    const newCard = { id, location: city.trim(), units }
    console.log('Adding card', newCard)
    setCards(prev => [...prev, newCard])
  }


  return (
    <div className="min-h-screen bg-background">
      <Header onAdd={addCard} />
      <CardsGrid cards={cards} onRemove={removeCard} />
    </div>
  )
}
