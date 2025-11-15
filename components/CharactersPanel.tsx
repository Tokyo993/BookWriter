'use client'

import { useState } from 'react'
import { Plus, User, X } from 'lucide-react'

interface Character {
  id: string
  name: string
  age?: number
  role: string
  bio: string
  goals: string
  fears: string
  motivation: string
  connections: string[]
}

interface CharactersPanelProps {
  projectId: string
}

export default function CharactersPanel({ projectId }: CharactersPanelProps) {
  const [characters, setCharacters] = useState<Character[]>([
    {
      id: 'char-1',
      name: 'Главный герой',
      age: 25,
      role: 'Протагонист',
      bio: 'Описание персонажа...',
      goals: 'Спасти мир',
      fears: 'Потеря близких',
      motivation: 'Справедливость',
      connections: [],
    },
  ])
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null)
  const [isCreating, setIsCreating] = useState(false)

  const handleCreateCharacter = () => {
    const newChar: Character = {
      id: `char-${Date.now()}`,
      name: 'Новый персонаж',
      role: '',
      bio: '',
      goals: '',
      fears: '',
      motivation: '',
      connections: [],
    }
    setCharacters([...characters, newChar])
    setSelectedCharacter(newChar)
    setIsCreating(true)
  }

  const handleSaveCharacter = (char: Character) => {
    setCharacters(characters.map((c) => (c.id === char.id ? char : c)))
    setIsCreating(false)
  }

  return (
    <div className="flex h-full">
      <div className="w-80 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-y-auto">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Персонажи</h2>
            <button
              onClick={handleCreateCharacter}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-2 space-y-2">
          {characters.map((char) => (
            <button
              key={char.id}
              onClick={() => setSelectedCharacter(char)}
              className={`w-full text-left p-3 rounded-lg transition-colors ${
                selectedCharacter?.id === char.id
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <div className="font-medium">{char.name}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{char.role}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900 p-6">
        {selectedCharacter ? (
          <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Имя</label>
                <input
                  type="text"
                  value={selectedCharacter.name}
                  onChange={(e) =>
                    setSelectedCharacter({ ...selectedCharacter, name: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Возраст</label>
                  <input
                    type="number"
                    value={selectedCharacter.age || ''}
                    onChange={(e) =>
                      setSelectedCharacter({
                        ...selectedCharacter,
                        age: parseInt(e.target.value) || undefined,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Роль</label>
                  <input
                    type="text"
                    value={selectedCharacter.role}
                    onChange={(e) =>
                      setSelectedCharacter({ ...selectedCharacter, role: e.target.value })
                    }
                    placeholder="Протагонист, Антагонист..."
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Биография</label>
                <textarea
                  value={selectedCharacter.bio}
                  onChange={(e) =>
                    setSelectedCharacter({ ...selectedCharacter, bio: e.target.value })
                  }
                  rows={4}
                  placeholder="Краткая биография персонажа..."
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Цели</label>
                <textarea
                  value={selectedCharacter.goals}
                  onChange={(e) =>
                    setSelectedCharacter({ ...selectedCharacter, goals: e.target.value })
                  }
                  rows={2}
                  placeholder="Чего хочет достичь персонаж?"
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Страхи</label>
                <textarea
                  value={selectedCharacter.fears}
                  onChange={(e) =>
                    setSelectedCharacter({ ...selectedCharacter, fears: e.target.value })
                  }
                  rows={2}
                  placeholder="Чего боится персонаж?"
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Мотивация</label>
                <textarea
                  value={selectedCharacter.motivation}
                  onChange={(e) =>
                    setSelectedCharacter({ ...selectedCharacter, motivation: e.target.value })
                  }
                  rows={2}
                  placeholder="Что мотивирует персонажа?"
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-700"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleSaveCharacter(selectedCharacter)}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Сохранить
                </button>
                <button
                  onClick={() => setSelectedCharacter(null)}
                  className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Отмена
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-500 dark:text-slate-400">
            <div className="text-center">
              <User className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>Выберите персонажа или создайте нового</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

