import { motion } from 'framer-motion'
import { TrendingUp, Home, Rocket } from 'lucide-react'
import { formatMoney } from '../utils/formatMoney'

const TYPE_CONFIG = {
  stock: {
    label: 'Акции',
    icon: TrendingUp,
    gradient: 'from-green-400 to-emerald-600',
    bg: 'bg-green-50',
    textColor: 'text-green-700',
    btnClass: 'from-green-500 to-emerald-600',
    btnLabel: 'Инвестировать',
    riskLabel: 'Средний риск',
  },
  realEstate: {
    label: 'Недвижимость',
    icon: Home,
    gradient: 'from-yellow-400 to-orange-500',
    bg: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    btnClass: 'from-yellow-500 to-orange-500',
    btnLabel: 'Купить',
    riskLabel: 'Низкий риск',
  },
  startup: {
    label: 'Стартап',
    icon: Rocket,
    gradient: 'from-purple-500 to-violet-700',
    bg: 'bg-purple-50',
    textColor: 'text-purple-700',
    btnClass: 'from-purple-500 to-violet-700',
    btnLabel: 'Рискнуть',
    riskLabel: 'Высокий риск',
  },
}

export default function OpportunityCard({ opportunity, canAfford, onBuy }) {
  const cfg = TYPE_CONFIG[opportunity.type]
  const Icon = cfg.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col"
    >
      <div className={`bg-gradient-to-br ${cfg.gradient} p-4 text-white`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium bg-white/20 px-2 py-0.5 rounded-full">{cfg.label}</span>
          <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{cfg.riskLabel}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-sm leading-tight">{opportunity.name}</div>
            <div className="text-2xl font-black mt-0.5">{formatMoney(opportunity.price)}</div>
          </div>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="space-y-2 mb-4 flex-1">
          {opportunity.type === 'stock' && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Рост в год</span>
              <span className="font-semibold text-green-600">8–20%</span>
            </div>
          )}
          {opportunity.type === 'realEstate' && (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Доход в год</span>
                <span className="font-semibold text-green-600">+{formatMoney(opportunity.passiveIncome)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Рост стоимости</span>
                <span className="font-semibold text-yellow-600">2–6%</span>
              </div>
            </>
          )}
          {opportunity.type === 'startup' && (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Срок</span>
                <span className="font-semibold text-gray-700">3 года</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Шанс успеха</span>
                <span className="font-semibold text-purple-600">25%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Потенциал</span>
                <span className="font-semibold text-purple-600">
                  x{opportunity.successMultiplier} = {formatMoney(opportunity.price * opportunity.successMultiplier)}
                </span>
              </div>
            </>
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => canAfford && onBuy(opportunity)}
          disabled={!canAfford}
          className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all ${
            canAfford
              ? `bg-gradient-to-r ${cfg.btnClass} text-white shadow-sm`
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          {canAfford ? cfg.btnLabel : 'Недостаточно средств'}
        </motion.button>
      </div>
    </motion.div>
  )
}
