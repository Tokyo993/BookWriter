'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { X, Maximize2 } from 'lucide-react'
import { useState } from 'react'

interface FocusModeProps {
  sceneId: string | null
  onExit: () => void
}

export default function FocusMode({ sceneId, onExit }: FocusModeProps) {
  const [wordCount, setWordCount] = useState(0)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Начните писать...',
      }),
    ],
    content: '<p></p>',
    editorProps: {
      attributes: {
        class: 'focus-mode prose prose-slate dark:prose-invert max-w-none focus:outline-none',
      },
    },
    onUpdate: ({ editor }) => {
      const text = editor.getText()
      setWordCount(text.split(/\s+/).filter(Boolean).length)
    },
  })

  return (
    <div className="fixed inset-0 bg-slate-900 z-50 flex flex-col">
      {/* Минималистичный заголовок */}
      <div className="flex items-center justify-between px-6 py-3 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-400">{wordCount} слов</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onExit}
            className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors"
            title="Выйти из режима фокуса"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Редактор на весь экран */}
      <div className="flex-1 overflow-y-auto bg-slate-900 text-slate-100">
        <div className="focus-mode">
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  )
}

