'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useJarvis } from '@/store/useJarvis'
import { CheckCircle2, Circle, Plus, Trash2, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function Tasks() {
  const { tasks, addTask, toggleTask, deleteTask } = useJarvis()
  const [isAdding, setIsAdding] = useState(false)
  const [newTask, setNewTask] = useState({
    title: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    dueDate: ''
  })

  const handleAdd = () => {
    if (!newTask.title.trim()) return

    addTask({
      title: newTask.title,
      completed: false,
      priority: newTask.priority,
      dueDate: newTask.dueDate ? new Date(newTask.dueDate) : undefined
    })

    setNewTask({ title: '', priority: 'medium', dueDate: '' })
    setIsAdding(false)
  }

  const priorityColors = {
    low: 'text-green-400 border-green-400/30',
    medium: 'text-yellow-400 border-yellow-400/30',
    high: 'text-red-400 border-red-400/30'
  }

  const priorityLabels = {
    low: 'Baixa',
    medium: 'Média',
    high: 'Alta'
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Tarefas</h2>
        <motion.button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg text-blue-400 flex items-center gap-2 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-5 h-5" />
          Nova Tarefa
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
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            placeholder="Título da tarefa..."
            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />

          <div className="flex gap-3">
            <select
              value={newTask.priority}
              onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="low">Baixa</option>
              <option value="medium">Média</option>
              <option value="high">Alta</option>
            </select>

            <input
              type="date"
              value={newTask.dueDate}
              onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all"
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

      {/* Lista de tarefas */}
      <div className="space-y-2">
        {tasks.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <Circle className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>Nenhuma tarefa ainda</p>
            <p className="text-sm mt-1">Clique em "Nova Tarefa" para começar</p>
          </div>
        ) : (
          tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`bg-white/5 border border-white/10 rounded-lg p-4 flex items-center gap-4 hover:bg-white/10 transition-all ${
                task.completed ? 'opacity-50' : ''
              }`}
            >
              {/* Checkbox */}
              <button
                onClick={() => toggleTask(task.id)}
                className="flex-shrink-0"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-400 hover:text-blue-400 transition-colors" />
                )}
              </button>

              {/* Conteúdo */}
              <div className="flex-1">
                <p className={`text-white ${task.completed ? 'line-through' : ''}`}>
                  {task.title}
                </p>

                <div className="flex items-center gap-3 mt-1">
                  {/* Prioridade */}
                  <span className={`text-xs px-2 py-1 rounded border ${priorityColors[task.priority]}`}>
                    {priorityLabels[task.priority]}
                  </span>

                  {/* Data */}
                  {task.dueDate && (
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(task.dueDate), "dd 'de' MMMM", { locale: ptBR })}
                    </span>
                  )}
                </div>
              </div>

              {/* Deletar */}
              <button
                onClick={() => deleteTask(task.id)}
                className="flex-shrink-0 text-red-400 hover:text-red-300 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
