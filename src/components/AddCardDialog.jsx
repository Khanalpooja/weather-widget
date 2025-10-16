import React, { useState } from 'react'
import { Plus } from 'lucide-react'

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'

export default function AddCardDialog({ onAdd }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ city: '', units: 'C' })

  function handleAdd() {
    if (!form.city.trim()) return
    onAdd({ city: form.city.trim(), units: form.units })
    setOpen(false)
    setForm({ city: '', units: form.units })
  }

  return (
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
          <Button onClick={handleAdd}>Add</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
