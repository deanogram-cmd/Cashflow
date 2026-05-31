import { motion } from 'framer-motion'
import { Trophy, RefreshCw, Play, TrendingUp, Briefcase, Calendar } from 'lucide-react'
import { formatMoney } from '../utils/formatMoney'
import { calcNetWorth, getRating } from '../utils/gameLogic'

export default function EndGameModal({ state, onRestart, onContinue }) {
  const won = state.gameStatus === 'won'
  const netWorth = calcNetWorth(state)
  const rating = getRating(state)
  const yearsPlayed = state.age - 18

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className={`p-8 text-center ${won ? 'bg-gradient-to-br from-green-400 to-emerald-600' : 'bg-gradient-to-br from-red-400 to-red-600'} text-white`}>
          <motion.div
            animate={won ? { rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.8 }}
            className="text-5xl mb-3"
          >
            {won ? '🏆' : '😔'}
          </motion.div>
          <h2 className="text-2xl font-bold mb-1">
            {won ? 'Поздравляем!' : 'Игра окончена'}
          </h2>
          <p className="text-white/80 text-sm">
            {won ? 'Вы стали миллионером!' : state.lostReason || 'Попробуйте ещё раз'}
          </p>
        </div>

        {/* Rating badge */}
        <div className="px-6 pt-5">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${rating.bg} ${rating.color} font-bold text-sm mx-auto`}>
            <Trophy className="w-4 h-4" />
            {rating.label}
          </div>
        </div>

        {/* Stats */}
        <div className="p-6 grid grid-cols-2 gap-3">
          {[
            { icon: Calendar, label: 'Возраст', value: `${state.age} лет` },
            { icon: TrendingUp, label: 'Лет сыграно', value: yearsPlayed },
            { icon: Briefcase, label: 'Чистый капитал', value: formatMoney(netWorth) },
            { icon: TrendingUp, label: 'Пассивный доход', value: `${formatMoney(state.passiveIncome)}/год` },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-gray-50 rounded-2xl p-3 text-center">
              <div className="text-xs text-gray-400 mb-1">{label}</div>
              <div className="font-bold text-gray-800 text-sm">{value}</div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="px-6 pb-6 flex flex-col gap-3">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onRestart}
            className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Начать заново
          </motion.button>
          {won && (
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onContinue}
              className="w-full py-3 border-2 border-gray-200 text-gray-700 font-bold rounded-2xl flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" /> Продолжить играть
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  )
}
