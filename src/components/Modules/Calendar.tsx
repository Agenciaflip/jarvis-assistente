'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useJarvis } from '@/store/useJarvis'
import { Calendar as CalendarIcon, Plus, Trash2, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function Calendar() {
  const { events, addEvent, deleteEvent } = useJarvis()
  const [isAdding, setIsAdding] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    description: ''
  })

  const handleAdd = () => {
    if (!newEvent.title.trim() || !newEvent.date) return

    addEvent({
      title: newEvent.title,
      date: new Date(newEvent.date),
      description: newEvent.description
    })

    setNewEvent({ title: '', date: '', description: '' })
    setIsAdding(false)
  }

  // Ordena eventos por data
  const sortedEvents = [...events].sort((a, b) =>
    new Date(a.date).getTime() - new Date(b.date).getTime()
  )

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Agenda</h2>
        <motion.button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 rounded-lg text-purple-400 flex items-center gap-2 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-5 h-5" />
          Novo Evento
        </motion.button>
      </div>

      {/* Form de adicionar */}
      {isAdding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white/5 border border-white/10 rounded-lg p-4 space-y-3"
        >
          <input
            type="text"
            value={newEvent.title}
            onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
            placeholder="Título do evento..."
            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            autoFocus
          />

          <input
            type="datetime-local"
            value={newEvent.date}
            onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <textarea
            value={newEvent.description}
            onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
            placeholder="Descrição (opcional)..."
            rows={3}
            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          />

          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all"
            >
              Adicionar
            </button>
            <button
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-400 rounded-lg transition-all"
            >
              Cancelar
            </button>
          </div>
        </motion.div>
      )}

      {/* Lista de eventos */}
      <div className="space-y-3">
        {sortedEvents.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <CalendarIcon className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>Nenhum evento agendado</p>
            <p className="text-sm mt-1">Clique em "Novo Evento" para começar</p>
          </div>
        ) : (
          sortedEvents.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-white font-medium mb-2">{event.title}</h3>

                  <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                    <Clock className="w-4 h-4" />
                    {format(new Date(event.date), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })}
                  </div>

                  {event.description && (
                    <p className="text-sm text-gray-400">{event.description}</p>
                  )}
                </div>

                <button
                  onClick={() => deleteEvent(event.id)}
                  className="flex-shrink-0 text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
