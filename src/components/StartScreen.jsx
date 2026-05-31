import { motion } from 'framer-motion'
import { TrendingUp, Target, Zap } from 'lucide-react'

export default function StartScreen({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-lg w-full"
      >
        {/* Logo icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-xl shadow-blue-200"
        >
          <TrendingUp className="w-12 h-12 text-white" />
        </motion.div>

        <h1 className="text-5xl font-bold text-gray-900 mb-2 tracking-tight">Cashflow Life</h1>
        <p className="text-xl text-gray-500 mb-8 font-medium">Симулятор жизни и финансовых целей</p>

        {/* Feature cards */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {[
            { icon: Target, label: '$1,000,000', sub: 'Главная цель', color: 'bg-green-50 text-green-600' },
            { icon: Zap, label: 'Активы', sub: 'Акции, недвижимость', color: 'bg-yellow-50 text-yellow-600' },
            { icon: TrendingUp, label: 'До 65 лет', sub: 'Живите и растите', color: 'bg-purple-50 text-purple-600' },
          ].map(({ icon: Icon, label, sub, color }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
            >
              <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-2 mx-auto`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-sm font-bold text-gray-800">{label}</div>
              <div className="text-xs text-gray-400 mt-0.5">{sub}</div>
            </motion.div>
          ))}
        </div>

        <p className="text-gray-500 mb-8 leading-relaxed">
          Выберите профессию, проживайте годы, покупайте активы и накопите{' '}
          <span className="text-blue-600 font-semibold">$1,000,000</span> до 65 лет.
        </p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white text-lg font-bold rounded-2xl shadow-lg shadow-blue-200 hover:shadow-xl transition-shadow"
        >
          Начать игру →
        </motion.button>
      </motion.div>
    </div>
  )
}
