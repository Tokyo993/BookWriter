'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BookOpen, Plus, FolderOpen } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [projects, setProjects] = useState<Array<{ id: string; name: string; language: string; createdAt: Date }>>([])

  const handleCreateProject = () => {
    const projectId = `project-${Date.now()}`
    router.push(`/project/${projectId}`)
  }

  const handleOpenProject = (projectId: string) => {
    router.push(`/project/${projectId}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            StoryForge
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Рабочее пространство для писателей
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <button
              onClick={handleCreateProject}
              className="p-8 bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-400 flex flex-col items-center justify-center min-h-[200px]"
            >
              <Plus className="w-12 h-12 text-blue-500 mb-4" />
              <h2 className="text-xl font-semibold mb-2">Создать новый проект</h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Начните новую книгу с нуля
              </p>
            </button>

            <button
              className="p-8 bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl transition-shadow border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-purple-500 dark:hover:border-purple-400 flex flex-col items-center justify-center min-h-[200px]"
            >
              <FolderOpen className="w-12 h-12 text-purple-500 mb-4" />
              <h2 className="text-xl font-semibold mb-2">Открыть проект</h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Продолжите работу над существующей книгой
              </p>
            </button>
          </div>

          {projects.length > 0 && (
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Недавние проекты
              </h2>
              <div className="space-y-2">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleOpenProject(project.id)}
                    className="w-full text-left p-4 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    <div className="font-medium">{project.name}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {project.language} • {project.createdAt.toLocaleDateString()}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

