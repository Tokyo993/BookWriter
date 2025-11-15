export interface Project {
  id: string
  name: string
  language: string
  createdAt: Date
  updatedAt: Date
}

export interface Part {
  id: string
  projectId: string
  title: string
  order: number
  chapters: Chapter[]
}

export interface Chapter {
  id: string
  partId: string
  title: string
  order: number
  scenes: Scene[]
}

export interface Scene {
  id: string
  chapterId: string
  title: string
  content: string
  pov?: string
  description?: string
  time?: string
  location?: string
  characters: string[]
  order: number
  createdAt: Date
  updatedAt: Date
}

export interface Character {
  id: string
  projectId: string
  name: string
  age?: number
  role: string
  bio: string
  goals: string
  fears: string
  motivation: string
  connections: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Location {
  id: string
  projectId: string
  name: string
  type: 'city' | 'country' | 'building' | 'region' | 'organization' | 'other'
  description: string
  events: string[]
  residents: string[]
  createdAt: Date
  updatedAt: Date
}

export interface TimelineEvent {
  id: string
  projectId: string
  date: string
  title: string
  description: string
  sceneId?: string
  order: number
}

export interface DailyStats {
  date: string
  words: number
  characters: number
}

