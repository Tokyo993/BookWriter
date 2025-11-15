'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { useState } from 'react'
import { Save, Eye, FileText, Clock, MapPin, User } from 'lucide-react'

interface TextEditorProps {
  sceneId: string | null
  projectId: string
}

export default function TextEditor({ sceneId, projectId }: TextEditorProps) {
  const [showPlan, setShowPlan] = useState(true)
  const [wordCount, setWordCount] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [sceneData, setSceneData] = useState({
    pov: '',
    description: '',
    time: '',
    location: '',
    characters: [] as string[],
  })

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Начните писать вашу сцену...',
      }),
    ],
    content: '<p></p>',
    editorProps: {
      attributes: {
        class: 'prose prose-slate dark:prose-invert max-w-none focus:outline-none',
      },
    },
    onUpdate: ({ editor }) => {
      const text = editor.getText()
      setWordCount(text.split(/\s+/).filter(Boolean).length)
      setCharCount(text.length)
    },
  })

  if (!sceneId) {
    return (
      <div className="flex items-center justify-center h-full text-slate-500 dark:text-slate-400">
        <div className="text-center">
          <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>Выберите сцену для редактирования</p>
        </div>
      </div>
    )
  }


  return (
    <div className="flex h-full">
      {/* Основной редактор */}
      <div className="flex-1 flex flex-col">
        <div className="border-b border-slate-200 dark:border-slate-700 px-6 py-3 flex items-center justify-between bg-white dark:bg-slate-800">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold">Сцена: {sceneId}</h2>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              {wordCount} слов • {charCount} символов
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowPlan(!showPlan)}
              className="px-3 py-1.5 text-sm border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <Eye className="w-4 h-4 inline mr-1" />
              {showPlan ? 'Скрыть план' : 'Показать план'}
            </button>
            <button className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
              <Save className="w-4 h-4 inline mr-1" />
              Сохранить
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-white dark:bg-slate-900">
          <EditorContent editor={editor} className="h-full" />
        </div>
      </div>

      {/* Панель плана */}
      {showPlan && (
        <div className="w-80 border-l border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 overflow-y-auto">
          <div className="p-4 space-y-4">
            <h3 className="font-semibold text-lg mb-4">План сцены</h3>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <User className="w-4 h-4" />
                POV персонажа
              </label>
              <input
                type="text"
                value={sceneData.pov}
                onChange={(e) => setSceneData({ ...sceneData, pov: e.target.value })}
                placeholder="Главный герой"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <Clock className="w-4 h-4" />
                Время действия
              </label>
              <input
                type="text"
                value={sceneData.time}
                onChange={(e) => setSceneData({ ...sceneData, time: e.target.value })}
                placeholder="Утро, 15 марта 2024"
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium mb-2">
                <MapPin className="w-4 h-4" />
                Место действия
              </label>
              <input
                type="text"
                value={sceneData.location}
                onChange={(e) => setSceneData({ ...sceneData, location: e.target.value })}
                placeholder="Город, дом, улица..."
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Краткое описание</label>
              <textarea
                value={sceneData.description}
                onChange={(e) => setSceneData({ ...sceneData, description: e.target.value })}
                placeholder="Что происходит в этой сцене?"
                rows={4}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Персонажи в сцене</label>
              <div className="space-y-2">
                {sceneData.characters.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">Нет персонажей</p>
                ) : (
                  sceneData.characters.map((char) => (
                    <div key={char} className="px-3 py-2 bg-white dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600">
                      {char}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

