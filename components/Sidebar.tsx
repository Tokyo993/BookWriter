'use client'

import { BookOpen, Users, Globe, Calendar, BarChart3, Moon, Sun, Home } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { useRouter } from 'next/navigation'

type TabType = 'book' | 'characters' | 'world' | 'timeline' | 'stats'

interface SidebarProps {
  activeTab: TabType
  onTabChange: (tab: TabType) => void
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const { theme, toggleTheme } = useTheme()
  const router = useRouter()

  const tabs = [
    { id: 'book' as TabType, label: 'Книга', icon: BookOpen },
    { id: 'characters' as TabType, label: 'Персонажи', icon: Users },
    { id: 'world' as TabType, label: 'Мир', icon: Globe },
    { id: 'timeline' as TabType, label: 'Таймлайн', icon: Calendar },
    { id: 'stats' as TabType, label: 'Статистика', icon: BarChart3 },
  ]

  return (
    <aside className="w-64 bg-slate-800 dark:bg-slate-900 text-white border-r border-slate-700 flex flex-col">
      <div className="p-4 flex-1">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">StoryForge</h2>
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-slate-700 rounded transition-colors"
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
        <nav className="space-y-2">
          <button
            onClick={() => router.push('/')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-slate-300 hover:bg-slate-700 hover:text-white"
          >
            <Home className="w-5 h-5" />
            <span>Главная</span>
          </button>
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

