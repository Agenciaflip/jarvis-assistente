import { create } from 'zustand'

interface Message {
  id: string
  text: string
  timestamp: Date
  isJarvis: boolean
}

interface Task {
  id: string
  title: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  dueDate?: Date
}

interface Event {
  id: string
  title: string
  date: Date
  description?: string
}

interface Transaction {
  id: string
  type: 'income' | 'expense'
  amount: number
  description: string
  date: Date
  category: string
}

interface JarvisState {
  // Conversação
  messages: Message[]
  isSpeaking: boolean
  currentMessage: string

  // Módulos
  tasks: Task[]
  events: Event[]
  transactions: Transaction[]

  // Actions
  speak: (text: string) => void
  addMessage: (text: string, isJarvis: boolean) => void
  addTask: (task: Omit<Task, 'id'>) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
  addEvent: (event: Omit<Event, 'id'>) => void
  deleteEvent: (id: string) => void
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void
  deleteTransaction: (id: string) => void
}

export const useJarvis = create<JarvisState>((set, get) => ({
  messages: [],
  isSpeaking: false,
  currentMessage: '',
  tasks: [],
  events: [],
  transactions: [],

  speak: (text: string) => {
    set({ isSpeaking: true, currentMessage: text })

    // Web Speech API (TTS)
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'pt-BR'
      utterance.rate = 1.1
      utterance.pitch = 1

      // Tentar usar voz do Google em português
      const voices = speechSynthesis.getVoices()
      const ptBrVoice = voices.find(voice => voice.lang === 'pt-BR')
      if (ptBrVoice) {
        utterance.voice = ptBrVoice
      }

      utterance.onend = () => {
        set({ isSpeaking: false, currentMessage: '' })
      }

      speechSynthesis.speak(utterance)
    }

    // Adiciona mensagem ao histórico
    get().addMessage(text, true)
  },

  addMessage: (text: string, isJarvis: boolean) => {
    const message: Message = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      timestamp: new Date(),
      isJarvis
    }
    set((state) => ({ messages: [...state.messages, message] }))
  },

  addTask: (task) => {
    const newTask: Task = {
      ...task,
      id: Math.random().toString(36).substr(2, 9)
    }
    set((state) => ({ tasks: [...state.tasks, newTask] }))
  },

  toggleTask: (id) => {
    set((state) => ({
      tasks: state.tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    }))
  },

  deleteTask: (id) => {
    set((state) => ({
      tasks: state.tasks.filter(task => task.id !== id)
    }))
  },

  addEvent: (event) => {
    const newEvent: Event = {
      ...event,
      id: Math.random().toString(36).substr(2, 9)
    }
    set((state) => ({ events: [...state.events, newEvent] }))
  },

  deleteEvent: (id) => {
    set((state) => ({
      events: state.events.filter(event => event.id !== id)
    }))
  },

  addTransaction: (transaction) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9)
    }
    set((state) => ({ transactions: [...state.transactions, newTransaction] }))
  },

  deleteTransaction: (id) => {
    set((state) => ({
      transactions: state.transactions.filter(t => t.id !== id)
    }))
  }
}))
