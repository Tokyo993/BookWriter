'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { Plus, ChevronRight, ChevronDown, FileText, Book, Folder } from 'lucide-react'

const DragDropContext = dynamic(
  () => import('react-beautiful-dnd').then((mod) => mod.DragDropContext),
  { ssr: false }
)
const Droppable = dynamic(
  () => import('react-beautiful-dnd').then((mod) => mod.Droppable),
  { ssr: false }
)
const Draggable = dynamic(
  () => import('react-beautiful-dnd').then((mod) => mod.Draggable),
  { ssr: false }
)

type DropResult = import('react-beautiful-dnd').DropResult

interface Part {
  id: string
  title: string
  chapters: Chapter[]
}

interface Chapter {
  id: string
  title: string
  scenes: Scene[]
}

interface Scene {
  id: string
  title: string
  pov?: string
  description?: string
  time?: string
  location?: string
}

interface BookStructureProps {
  projectId: string
  selectedScene: string | null
  onSceneSelect: (sceneId: string) => void
}

export default function BookStructure({ projectId, selectedScene, onSceneSelect }: BookStructureProps) {
  const [parts, setParts] = useState<Part[]>([
    {
      id: 'part-1',
      title: 'Часть 1',
      chapters: [
        {
          id: 'chapter-1',
          title: 'Глава 1',
          scenes: [
            { id: 'scene-1', title: 'Сцена 1', pov: 'Главный герой', description: 'Начало истории' },
            { id: 'scene-2', title: 'Сцена 2', pov: 'Главный герой' },
          ],
        },
      ],
    },
  ])
  const [expandedParts, setExpandedParts] = useState<Set<string>>(new Set(['part-1']))
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set(['chapter-1']))

  const togglePart = (partId: string) => {
    const newExpanded = new Set(expandedParts)
    if (newExpanded.has(partId)) {
      newExpanded.delete(partId)
    } else {
      newExpanded.add(partId)
    }
    setExpandedParts(newExpanded)
  }

  const toggleChapter = (chapterId: string) => {
    const newExpanded = new Set(expandedChapters)
    if (newExpanded.has(chapterId)) {
      newExpanded.delete(chapterId)
    } else {
      newExpanded.add(chapterId)
    }
    setExpandedChapters(newExpanded)
  }

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return

    const { source, destination, draggableId } = result

    // TODO: Implement drag and drop reordering logic
    // This would update the order of scenes within chapters
    console.log('Drag ended:', { source, destination, draggableId })
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Структура книги</h2>
        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded">
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="space-y-2">
          {parts.map((part) => (
            <div key={part.id} className="border border-slate-200 dark:border-slate-700 rounded-lg">
              <button
                onClick={() => togglePart(part.id)}
                className="w-full flex items-center gap-2 px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-t-lg"
              >
                {expandedParts.has(part.id) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
                <Book className="w-4 h-4" />
                <span className="font-medium">{part.title}</span>
              </button>

              {expandedParts.has(part.id) && (
                <div className="pl-6 space-y-1 pb-2">
                  {part.chapters.map((chapter) => (
                    <div key={chapter.id}>
                      <button
                        onClick={() => toggleChapter(chapter.id)}
                        className="w-full flex items-center gap-2 px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded"
                      >
                        {expandedChapters.has(chapter.id) ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                        <Folder className="w-4 h-4" />
                        <span>{chapter.title}</span>
                      </button>

                      {expandedChapters.has(chapter.id) && (
                        <Droppable droppableId={chapter.id}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.droppableProps}
                              className="pl-6 space-y-1"
                            >
                              {chapter.scenes.map((scene, index) => (
                                <Draggable key={scene.id} draggableId={scene.id} index={index}>
                                  {(provided, snapshot) => (
                                    <div
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      onClick={() => onSceneSelect(scene.id)}
                                      className={`flex items-center gap-2 px-3 py-1.5 rounded cursor-pointer ${
                                        selectedScene === scene.id
                                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                                          : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                                      } ${snapshot.isDragging ? 'opacity-50' : ''}`}
                                    >
                                      <FileText className="w-4 h-4" />
                                      <span className="text-sm">{scene.title}</span>
                                    </div>
                                  )}
                                </Draggable>
                              ))}
                              {provided.placeholder}
                            </div>
                          )}
                        </Droppable>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  )
}

