'use client'

import { useState } from 'react'
import { Plus, Globe, MapPin, Building2, Sparkles } from 'lucide-react'

interface Location {
  id: string
  name: string
  type: 'city' | 'country' | 'building' | 'region' | 'other'
  description: string
  events: string[]
  residents: string[]
}

interface WorldPanelProps {
  projectId: string
}

export default function WorldPanel({ projectId }: WorldPanelProps) {
  const [locations, setLocations] = useState<Location[]>([
    {
      id: 'loc-1',
      name: 'Главный город',
      type: 'city',
      description: 'Описание локации...',
      events: [],
      residents: [],
    },
  ])
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)

  const getIcon = (type: string) => {
    switch (type) {
      case 'city':
        return Building2
      case 'country':
        return Globe
      default:
        return MapPin
    }
  }

  return (
    <div className="flex h-full">
      <div className="w-80 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-y-auto">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Мир и локации</h2>
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded">
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-2 space-y-2">
          {locations.map((loc) => {
            const Icon = getIcon(loc.type)
            return (
              <button
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                className={`w-full text-left p-3 rounded-lg transition-colors flex items-center gap-2 ${
                  selectedLocation?.id === loc.id
                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <div>
                  <div className="font-medium">{loc.name}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 capitalize">{loc.type}</div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900 p-6">
        {selectedLocation ? (
          <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Название</label>
                <input
                  type="text"
                  value={selectedLocation.name}
                  onChange={(e) =>
                    setSelectedLocation({ ...selectedLocation, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Тип</label>
                <select
                  value={selectedLocation.type}
                  onChange={(e) =>
                    setSelectedLocation({
                      ...selectedLocation,
                      type: e.target.value as Location['type'],
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                >
                  <option value="city">Город</option>
                  <option value="country">Страна</option>
                  <option value="building">Здание</option>
                  <option value="region">Регион</option>
                  <option value="other">Другое</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Описание</label>
                <textarea
                  value={selectedLocation.description}
                  onChange={(e) =>
                    setSelectedLocation({ ...selectedLocation, description: e.target.value })
                  }
                  rows={6}
                  placeholder="Описание локации, её особенности, история..."
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Важные события</label>
                <div className="space-y-2">
                  {selectedLocation.events.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">Нет событий</p>
                  ) : (
                    selectedLocation.events.map((event, idx) => (
                      <div key={idx} className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded">
                        {event}
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Жители / Посетители</label>
                <div className="space-y-2">
                  {selectedLocation.residents.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">Нет жителей</p>
                  ) : (
                    selectedLocation.residents.map((resident, idx) => (
                      <div key={idx} className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded">
                        {resident}
                      </div>
                    ))
                  )}
                </div>
              </div>

              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Сохранить
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-500 dark:text-slate-400">
            <div className="text-center">
              <Globe className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Выберите локацию или создайте новую</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

