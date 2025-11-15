'use client'

import { BarChart3, TrendingUp, Target, Calendar } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

interface StatsPanelProps {
  projectId: string
}

export default function StatsPanel({ projectId }: StatsPanelProps) {
  // Примерные данные для демонстрации
  const dailyStats = [
    { date: '01.01', words: 1200 },
    { date: '02.01', words: 1500 },
    { date: '03.01', words: 800 },
    { date: '04.01', words: 2000 },
    { date: '05.01', words: 1800 },
    { date: '06.01', words: 2200 },
    { date: '07.01', words: 1900 },
  ]

  const totalWords = dailyStats.reduce((sum, day) => sum + day.words, 0)
  const averageWords = Math.round(totalWords / dailyStats.length)
  const targetWords = 1000
  const daysWithTarget = dailyStats.filter((day) => day.words >= targetWords).length

  return (
    <div className="h-full overflow-y-auto bg-slate-50 dark:bg-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <BarChart3 className="w-6 h-6" />
            Статистика проекта
          </h2>
        </div>

        {/* Карточки с общей статистикой */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">Всего слов</span>
              <Target className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl font-bold">{totalWords.toLocaleString()}</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">Среднее в день</span>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold">{averageWords.toLocaleString()}</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">Цель в день</span>
              <Calendar className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold">{targetWords.toLocaleString()}</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600 dark:text-slate-400">Дней с целью</span>
              <BarChart3 className="w-5 h-5 text-orange-500" />
            </div>
            <div className="text-3xl font-bold">
              {daysWithTarget}/{dailyStats.length}
            </div>
          </div>
        </div>

        {/* График прогресса */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Прогресс по дням</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="words" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Линейный график тренда */}
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Тренд написания</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="words" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

