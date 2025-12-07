'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useJarvis } from '@/store/useJarvis'
import { TrendingUp, TrendingDown, Plus, Trash2, DollarSign } from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function Finance() {
  const { transactions, addTransaction, deleteTransaction } = useJarvis()
  const [isAdding, setIsAdding] = useState(false)
  const [newTransaction, setNewTransaction] = useState({
    type: 'income' as 'income' | 'expense',
    amount: '',
    description: '',
    category: '',
    date: format(new Date(), 'yyyy-MM-dd')
  })

  const handleAdd = () => {
    if (!newTransaction.description.trim() || !newTransaction.amount) return

    addTransaction({
      type: newTransaction.type,
      amount: parseFloat(newTransaction.amount),
      description: newTransaction.description,
      category: newTransaction.category,
      date: new Date(newTransaction.date)
    })

    setNewTransaction({
      type: 'income',
      amount: '',
      description: '',
      category: '',
      date: format(new Date(), 'yyyy-MM-dd')
    })
    setIsAdding(false)
  }

  // Calcula totais
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpense

  // Ordena por data (mais recente primeiro)
  const sortedTransactions = [...transactions].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Financeiro</h2>
        <motion.button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 rounded-lg text-green-400 flex items-center gap-2 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-5 h-5" />
          Nova Transação
        </motion.button>
      </div>

      {/* Cards de resumo */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Receitas */}
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="text-sm text-gray-400">Receitas</span>
          </div>
          <p className="text-2xl font-bold text-green-400">
            R$ {totalIncome.toFixed(2)}
          </p>
        </div>

        {/* Despesas */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-red-400" />
            <span className="text-sm text-gray-400">Despesas</span>
          </div>
          <p className="text-2xl font-bold text-red-400">
            R$ {totalExpense.toFixed(2)}
          </p>
        </div>

        {/* Saldo */}
        <div className={`border rounded-lg p-4 ${
          balance >= 0
            ? 'bg-blue-500/10 border-blue-500/30'
            : 'bg-red-500/10 border-red-500/30'
        }`}>
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className={`w-5 h-5 ${balance >= 0 ? 'text-blue-400' : 'text-red-400'}`} />
            <span className="text-sm text-gray-400">Saldo</span>
          </div>
          <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-400' : 'text-red-400'}`}>
            R$ {balance.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Form de adicionar */}
      {isAdding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white/5 border border-white/10 rounded-lg p-4 space-y-3"
        >
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setNewTransaction({ ...newTransaction, type: 'income' })}
              className={`px-4 py-2 rounded-lg border transition-all ${
                newTransaction.type === 'income'
                  ? 'bg-green-500/20 border-green-500/50 text-green-400'
                  : 'bg-white/5 border-white/10 text-gray-400'
              }`}
            >
              <TrendingUp className="w-4 h-4 inline mr-2" />
              Receita
            </button>
            <button
              onClick={() => setNewTransaction({ ...newTransaction, type: 'expense' })}
              className={`px-4 py-2 rounded-lg border transition-all ${
                newTransaction.type === 'expense'
                  ? 'bg-red-500/20 border-red-500/50 text-red-400'
                  : 'bg-white/5 border-white/10 text-gray-400'
              }`}
            >
              <TrendingDown className="w-4 h-4 inline mr-2" />
              Despesa
            </button>
          </div>

          <input
            type="number"
            step="0.01"
            value={newTransaction.amount}
            onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
            placeholder="Valor (R$)..."
            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="text"
            value={newTransaction.description}
            onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
            placeholder="Descrição..."
            className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              value={newTransaction.category}
              onChange={(e) => setNewTransaction({ ...newTransaction, category: e.target.value })}
              placeholder="Categoria..."
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="date"
              value={newTransaction.date}
              onChange={(e) => setNewTransaction({ ...newTransaction, date: e.target.value })}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-all"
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

      {/* Lista de transações */}
      <div className="space-y-2">
        {sortedTransactions.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <DollarSign className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p>Nenhuma transação registrada</p>
            <p className="text-sm mt-1">Clique em "Nova Transação" para começar</p>
          </div>
        ) : (
          sortedTransactions.map((transaction) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-center gap-4 hover:bg-white/10 transition-all"
            >
              {/* Ícone */}
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                transaction.type === 'income'
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {transaction.type === 'income' ? (
                  <TrendingUp className="w-5 h-5" />
                ) : (
                  <TrendingDown className="w-5 h-5" />
                )}
              </div>

              {/* Conteúdo */}
              <div className="flex-1">
                <p className="text-white font-medium">{transaction.description}</p>
                <div className="flex items-center gap-3 mt-1">
                  {transaction.category && (
                    <span className="text-xs text-gray-400 px-2 py-1 bg-white/5 rounded">
                      {transaction.category}
                    </span>
                  )}
                  <span className="text-xs text-gray-400">
                    {format(new Date(transaction.date), "dd 'de' MMMM", { locale: ptBR })}
                  </span>
                </div>
              </div>

              {/* Valor */}
              <div className="text-right">
                <p className={`text-lg font-bold ${
                  transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'} R$ {transaction.amount.toFixed(2)}
                </p>
              </div>

              {/* Deletar */}
              <button
                onClick={() => deleteTransaction(transaction.id)}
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
