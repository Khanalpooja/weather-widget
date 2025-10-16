import React, { useEffect, useState, useCallback } from 'react'
import { RefreshCcw, Trash2, MapPin } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { fetchWeather } from '@/lib/weatherAPI'

function formatTemp(units, c, f) {
  return units === 'F' ? `${Math.round(f)}°F` : `${Math.round(c)}°C`
}

export default function WeatherCard({ card, onRemove }) {
  const [data, setData] = useState(card.data || null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [units, setUnits] = useState(card.units || 'C')

  useEffect(() => {
    setUnits(card.units || 'C')
  }, [card.units])

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const d = await fetchWeather(card.location, 4)
      setData(d)
    } catch (e) {
      setError(String(e.message || e))
    } finally {
      setLoading(false)
    }
  }, [card.location])

  useEffect(() => {
    // fetch on mount if no data
    if (!data && !loading && !error) {
      refresh()
    }
  }, [card.location])

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="pb-1">
        <CardTitle className="flex items-center gap-2 text-xl">
          <MapPin className="h-5 w-5 text-muted-foreground" />
          {data?.location?.name ? `${data.location.name}, ${data.location.region}` : card.location}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
  {loading && <div className="text-sm text-muted-foreground">Loading…</div>}
  {error && <div className="text-sm text-red-600">Error: {error}</div>}

        {data && (
          <>
            <div className="mt-1 flex items-end gap-3">
              <div className="text-4xl font-bold">
                {formatTemp(units, data.current.temp_c, data.current.temp_f)}
              </div>
              <div className="text-muted-foreground">{data.current.condition}</div>
              {data.current.icon && (
                <img src={`https:${data.current.icon}`} alt={data.current.condition || 'icon'} className="h-8 w-8" />
              )}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-lg border p-2">
                <div className="text-muted-foreground">Humidity</div>
                <div className="font-medium">{data.current.humidity}%</div>
              </div>
              <div className="rounded-lg border p-2">
                <div className="text-muted-foreground">Wind</div>
                <div className="font-medium">{Math.round(data.current.wind_kph)} kph {data.current.wind_dir}</div>
              </div>
              <div className="rounded-lg border p-2">
                <div className="text-muted-foreground">Feels like</div>
                <div className="font-medium">
                  {formatTemp(units, data.current.feelslike_c, data.current.feelslike_f)}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm font-semibold mb-2">Next 3 days</div>
              <div className="grid grid-cols-3 gap-3">
                {data.forecastDays.slice(1, 4).map(day => (
                  <div key={day.date} className="rounded-lg border p-2 text-center">
                    <div className="text-xs text-muted-foreground">
                      {new Date(day.date).toLocaleDateString(undefined, { weekday: 'short' })}
                    </div>
                    {day.icon && (
                      <img src={`https:${day.icon}`} alt="" className="mx-auto h-8 w-8" />
                    )}
                    <div className="text-sm font-medium">{formatTemp(units, day.max_c, day.max_f)}</div>
                    <div className="text-xs text-muted-foreground">Low {formatTemp(units, day.min_c, day.min_f)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2" onClick={refresh} disabled={loading}>
                <RefreshCcw className="h-4 w-4" /> Refresh
              </Button>
              <Button variant="destructive" size="sm" className="gap-2" onClick={() => onRemove(card.id)}>
                <Trash2 className="h-4 w-4" /> Remove
              </Button>

              <Button variant="ghost" size="sm" className="ml-auto" onClick={() => setUnits(u => (u === 'C' ? 'F' : 'C'))}>
                Toggle °{units === 'C' ? 'F' : 'C'}
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
