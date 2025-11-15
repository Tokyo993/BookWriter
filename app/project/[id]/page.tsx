'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import BookStructure from '@/components/BookStructure'
import TextEditor from '@/components/TextEditor'
import CharactersPanel from '@/components/CharactersPanel'
import WorldPanel from '@/components/WorldPanel'
import TimelinePanel from '@/components/TimelinePanel'
import StatsPanel from '@/components/StatsPanel'
import FocusMode from '@/components/FocusMode'

type TabType = 'book' | 'characters' | 'world' | 'timeline' | 'stats'

export default function ProjectPage() {
  const params = useParams()
  const projectId = params.id as string
  const [activeTab, setActiveTab] = useState<TabType>('book')
  const [selectedScene, setSelectedScene] = useState<string | null>(null)
  const [isFocusMode, setIsFocusMode] = useState(false)

  if (isFocusMode) {
    return <FocusMode sceneId={selectedScene} onExit={() => setIsFocusMode(false)} />
  }

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Проект: {projectId}</h1>
          <button
            onClick={() => setIsFocusMode(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Режим фокуса
          </button>
        </header>

        <div className="flex-1 overflow-hidden">
          {activeTab === 'book' && (
            <div className="flex h-full">
              <div className="w-80 border-r border-slate-200 dark:border-slate-700 overflow-y-auto">
                <BookStructure 
                  projectId={projectId}
                  selectedScene={selectedScene}
                  onSceneSelect={setSelectedScene}
                />
              </div>
              <div className="flex-1">
                <TextEditor 
                  sceneId={selectedScene}
                  projectId={projectId}
                />
              </div>
            </div>
          )}

          {activeTab === 'characters' && (
            <CharactersPanel projectId={projectId} />
          )}

          {activeTab === 'world' && (
            <WorldPanel projectId={projectId} />
          )}

          {activeTab === 'timeline' && (
            <TimelinePanel projectId={projectId} />
          )}

          {activeTab === 'stats' && (
            <StatsPanel projectId={projectId} />
          )}
        </div>
      </div>
    </div>
  )
}

