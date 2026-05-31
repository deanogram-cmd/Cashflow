import { motion } from 'framer-motion'
import { Target, Shield } from 'lucide-react'
import { formatMoney } from '../utils/formatMoney'

export default function GoalProgress({ netWorth, passiveIncome, expenses, financialFreedom }) {
  const goal = 1000000
  const progress = Math.min(netWorth / goal, 1)
  const freedomProgress = expenses > 0 ? Math.min(passiveIncome / expenses, 1) : 0

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-green-50 flex items-center justify-center">
          <Target className="w-4 h-4 text-green-600" />
        </div>
        <span className="font-semibold text-gray-800">Цель: $1,000,000</span>
        {financialFreedom && (
          <span className="ml-auto flex items-center gap-1 text-xs font-medium text-purple-600 bg-purple-50 px-2.5 py-1 rounded-full">
            <Shield className="w-3 h-3" /> Финансовая свобода
          </span>
        )}
      </div>

      {/* Main goal */}
      <div className="mb-1 flex justify-between text-sm">
        <span className="text-gray-500">Чистый капитал</span>
        <span className="font-bold text-gray-800">{formatMoney(netWorth)} / {formatMoney(goal)}</span>
      </div>
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-4">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
        />
      </div>
      <div className="text-xs text-gray-400 mb-4">{(progress * 100).toFixed(1)}% до цели</div>

      {/* Financial freedom */}
      <div className="mb-1 flex justify-between text-sm">
        <span className="text-gray-500">Пассивный доход / Расходы</span>
        <span className="font-bold text-gray-800">{formatMoney(passiveIncome)} / {formatMoney(expenses)}</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${freedomProgress * 100}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-purple-400 to-purple-600 rounded-full"
        />
      </div>
      <div className="text-xs text-gray-400 mt-1">{(freedomProgress * 100).toFixed(1)}% к финансовой свободе</div>
    </div>
  )
}
