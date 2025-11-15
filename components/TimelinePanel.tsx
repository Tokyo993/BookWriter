'use client'

import { useState } from 'react'
import { Calendar, Clock } from 'lucide-react'

interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
  sceneId?: string
}

interface TimelinePanelProps {
  projectId: string
}

export default function TimelinePanel({ projectId }: TimelinePanelProps) {
  const [events, setEvents] = useState<TimelineEvent[]>([
    {
      id: 'event-1',
      date: '2024-01-01',
      title: 'Начало истории',
      description: 'Главный герой начинает свой путь',
      sceneId: 'scene-1',
    },
  ])

  return (
    <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            Таймлайн сюжета
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Визуализация временной линии событий в вашей книге
          </p>
        </div>

        <div className="relative">
          {/* Вертикальная линия */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-500"></div>

          <div className="space-y-8">
            {events.map((event, index) => (
              <div key={event.id} className="relative flex items-start gap-4">
                {/* Точка на линии */}
                <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full border-4 border-white dark:border-slate-900">
                  <Clock className="w-6 h-6 text-white" />
                </div>

                {/* Содержимое события */}
                <div className="flex-1 bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 ml-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold">{event.title}</h3>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {new Date(event.date).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mb-2">{event.description}</p>
                  {event.sceneId && (
                    <span className="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
                      Сцена: {event.sceneId}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {events.length === 0 && (
          <div className="text-center py-12 text-slate-500 dark:text-slate-400">
            <Calendar className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Нет событий в таймлайне</p>
            <p className="text-sm mt-2">Создайте события, привязанные к сценам</p>
          </div>
        )}
      </div>
    </div>
  )
}

