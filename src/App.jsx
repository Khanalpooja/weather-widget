import React, { useEffect, useMemo, useState } from 'react'
import { fetchWeather } from './lib/weatherAPI.js'
import { Plus, RefreshCcw, Trash2, MapPin } from 'lucide-react'

// shadcn/ui
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'

function formatTemp(units, c, f) {
  return units === 'F' ? `${Math.round(f)}°F` : `${Math.round(c)}°C`
}

export default function App() {
  // each card: { id, q, units, data, loading, error }
  const [cards, setCards] = useState([
    { id: crypto.randomUUID(), q: 'Chicago, IL', units: 'C' },
    { id: crypto.randomUUID(), q: 'New York, NY', units: 'C' },
    { id: crypto.randomUUID(), q: 'Seattle, WA', units: 'C' },
  ])

  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ city: '', units: 'C' })

  // initial fetch for demo cards
  useEffect(() => {
    cards.forEach((c) => {
      if (!c.data && !c.loading) refreshCard(c.id)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function refreshCard(id) {
    setCards(prev => prev.map(c => c.id === id ? { ...c, loading: true, error: null } : c))
    const card = cards.find(c => c.id === id)
    try {
      const data = await fetchWeather(card.q, 4)
      setCards(prev => prev.map(c => c.id === id ? { ...c, data, loading: false } : c))
    } catch (e) {
      setCards(prev => prev.map(c => c.id === id ? { ...c, loading: false, error: String(e.message || e) } : c))
    }
  }

  function removeCard(id) {
    setCards(prev => prev.filter(c => c.id !== id))
  }

  function addCard() {
    if (!form.city.trim()) return
    const id = crypto.randomUUID()
    const newCard = { id, q: form.city.trim(), units: form.units }
    setCards(prev => [newCard, ...prev])
    setOpen(false)
    setForm({ city: '', units: form.units })
    // fetch immediately
    setTimeout(() => refreshCard(id), 0)
  }

  const headerRight = useMemo(() => (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="gap-2">
          <Plus className="h-5 w-5" />
          Add Weather Card
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Weather Card</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="city">Location</Label>
            <Input
              id="city"
              placeholder="City, ST or lat,lon"
              value={form.city}
              onChange={(e) => setForm(f => ({ ...f, city: e.target.value }))}
            />
          </div>
          <div className="grid gap-2">
            <Label>Units</Label>
            <Select value={form.units} onValueChange={(v) => setForm(f => ({ ...f, units: v }))}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="C">°C</SelectItem>
                <SelectItem value="F">°F</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={addCard}>Add</Button>
        </div>
      </DialogContent>
    </Dialog>
  ), [open, form])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="mx-auto max-w-6xl px-6 pt-8 pb-4">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold tracking-tight">Weather Dashboard</h1>
          {headerRight}
        </div>
      </div>

      <Separator />

      {/* Cards Grid */}
      <div className="mx-auto max-w-6xl px-6 py-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const d = c.data
          return (
            <Card key={c.id} className="rounded-2xl shadow-sm">
              <CardHeader className="pb-1">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  {d?.location?.name ? `${d.location.name}, ${d.location.region}` : c.q}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                {/* Status */}
                {c.loading && <div className="text-sm text-muted-foreground">Loading…</div>}
                {c.error && <div className="text-sm text-red-600">Error: {c.error}</div>}

                {/* Current */}
                {d && (
                  <>
                    <div className="mt-1 flex items-end gap-3">
                      <div className="text-4xl font-bold">
                        {formatTemp(c.units, d.current.temp_c, d.current.temp_f)}
                      </div>
                      <div className="text-muted-foreground">{d.current.condition}</div>
                      {d.current.icon && (
                        <img
                          src={`https:${d.current.icon}`}
                          alt={d.current.condition || 'icon'}
                          className="h-8 w-8"
                        />
                      )}
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                      <div className="rounded-lg border p-2">
                        <div className="text-muted-foreground">Humidity</div>
                        <div className="font-medium">{d.current.humidity}%</div>
                      </div>
                      <div className="rounded-lg border p-2">
                        <div className="text-muted-foreground">Wind</div>
                        <div className="font-medium">{Math.round(d.current.wind_kph)} kph {d.current.wind_dir}</div>
                      </div>
                      <div className="rounded-lg border p-2">
                        <div className="text-muted-foreground">Feels like</div>
                        <div className="font-medium">
                          {formatTemp(c.units, d.current.feelslike_c, d.current.feelslike_f)}
                        </div>
                      </div>
                    </div>

                    {/* 3-day mini-forecast */}
                    <div className="mt-6">
                      <div className="text-sm font-semibold mb-2">Next 3 days</div>
                      <div className="grid grid-cols-3 gap-3">
                        {d.forecastDays.slice(1, 4).map(day => (
                          <div key={day.date} className="rounded-lg border p-2 text-center">
                            <div className="text-xs text-muted-foreground">
                              {new Date(day.date).toLocaleDateString(undefined, { weekday: 'short' })}
                            </div>
                            {day.icon && (
                              <img src={`https:${day.icon}`} alt="" className="mx-auto h-8 w-8" />
                            )}
                            <div className="text-sm font-medium">
                              {formatTemp(c.units, day.max_c, day.max_f)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Low {formatTemp(c.units, day.min_c, day.min_f)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        onClick={() => refreshCard(c.id)}
                        disabled={c.loading}
                      >
                        <RefreshCcw className="h-4 w-4" /> Refresh
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="gap-2"
                        onClick={() => removeCard(c.id)}
                      >
                        <Trash2 className="h-4 w-4" /> Remove
                      </Button>

                      {/* quick toggle units */}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-auto"
                        onClick={() =>
                          setCards(prev =>
                            prev.map(x =>
                              x.id === c.id ? { ...x, units: x.units === 'C' ? 'F' : 'C' } : x
                            )
                          )
                        }
                      >
                        Toggle °{c.units === 'C' ? 'F' : 'C'}
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
