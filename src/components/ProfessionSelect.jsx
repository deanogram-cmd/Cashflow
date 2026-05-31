import { motion } from 'framer-motion'
import { ArrowLeft, Star } from 'lucide-react'
import { PROFESSIONS } from '../data/professions'
import { formatMoney } from '../utils/formatMoney'

export default function ProfessionSelect({ onSelect, onBack }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Назад
          </button>
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Выберите профессию</h2>
          <p className="text-gray-500 mb-8">Ваш стартовый путь к миллиону</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PROFESSIONS.map((prof, i) => (
            <motion.div
              key={prof.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.1)' }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer"
              onClick={() => onSelect(prof)}
            >
              {/* Gradient header */}
              <div className={`bg-gradient-to-br ${prof.gradient} p-6 text-white`}>
                <div className="text-4xl mb-2">{prof.icon}</div>
                <div className="text-2xl font-bold">{prof.name}</div>
                <span className="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
                  {prof.difficulty}
                </span>
              </div>

              {/* Stats */}
              <div className="p-5">
                <p className="text-sm text-gray-500 mb-4">{prof.description}</p>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-0.5">Старт</div>
                    <div className="text-sm font-bold text-gray-800">{formatMoney(prof.startCash)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-0.5">Зарплата</div>
                    <div className="text-sm font-bold text-green-600">{formatMoney(prof.salary)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-0.5">Расходы</div>
                    <div className="text-sm font-bold text-red-500">{formatMoney(prof.expenses)}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl p-3 mb-4">
                  <Star className="w-3.5 h-3.5 text-yellow-500" />
                  <span>{prof.bonus}</span>
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={(e) => { e.stopPropagation(); onSelect(prof) }}
                  className={`w-full py-3 bg-gradient-to-r ${prof.gradient} text-white font-bold rounded-xl text-sm`}
                >
                  Выбрать профессию
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
