import React, { useState } from 'react'
import Header from './components/Header'
import CardsGrid from './components/CardsGrid'

// each card: { id, location, units, data, loading, error }
export default function App() {
  const [cards, setCards] = useState([
    { id: crypto.randomUUID(), location: 'Huntsville, AL', units: 'F' },
    { id: crypto.randomUUID(), location: 'Knoxville, TN', units: 'F' },
    { id: crypto.randomUUID(), location: 'Chicago, IL', units: 'F' },
  ])

  // remove card by id and filtering all cards except the one with the given id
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
