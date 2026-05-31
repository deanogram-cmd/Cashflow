import { motion } from 'framer-motion'
import { Briefcase, TrendingUp, Home, Rocket } from 'lucide-react'
import { formatMoney } from '../utils/formatMoney'

export default function Portfolio({ assets, passiveIncome }) {
  const stocks = assets.filter((a) => a.type === 'stock')
  const realestate = assets.filter((a) => a.type === 'realEstate')
  const startups = assets.filter((a) => a.type === 'startup')
  const totalValue = assets.reduce((s, a) => s + (a.value || 0), 0)

  const categories = [
    { label: 'Акции', count: stocks.length, value: stocks.reduce((s, a) => s + a.value, 0), Icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Недвижимость', count: realestate.length, value: realestate.reduce((s, a) => s + a.value, 0), Icon: Home, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Стартапы', count: startups.length, value: startups.reduce((s, a) => s + a.value, 0), Icon: Rocket, color: 'text-purple-600', bg: 'bg-purple-50' },
  ]

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
            <Briefcase className="w-4 h-4 text-blue-600" />
          </div>
          <span className="font-semibold text-gray-800">Портфель активов</span>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-400">Общая стоимость</div>
          <div className="font-bold text-gray-800">{formatMoney(totalValue)}</div>
        </div>
      </div>

      {assets.length === 0 ? (
        <p className="text-gray-400 text-sm text-center py-6">Нет активов. Начните инвестировать!</p>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-3 mb-4">
            {categories.map(({ label, count, value, Icon, color, bg }) => (
              <div key={label} className={`${bg} rounded-xl p-3 text-center`}>
                <Icon className={`w-4 h-4 ${color} mx-auto mb-1`} />
                <div className={`text-sm font-bold ${color}`}>{count}</div>
                <div className="text-xs text-gray-500">{label}</div>
                <div className="text-xs font-medium text-gray-700 mt-0.5">{formatMoney(value)}</div>
              </div>
            ))}
          </div>

          {/* Asset list */}
          <div className="space-y-2">
            {assets.map((a) => (
              <motion.div
                key={a.id}
                layout
                className="flex items-center justify-between text-sm py-2 border-b border-gray-50 last:border-0"
              >
                <div>
                  <div className="font-medium text-gray-800 text-xs">{a.name}</div>
                  {a.type === 'startup' && (
                    <div className={`text-xs mt-0.5 ${a.status === 'success' ? 'text-green-500' : a.status === 'failed' ? 'text-red-400' : 'text-gray-400'}`}>
                      {a.status === 'success' ? '✓ Успех!' : a.status === 'failed' ? '✗ Провал' : `${a.yearsLeft} лет до итога`}
                    </div>
                  )}
                  {a.passiveIncome > 0 && (
                    <div className="text-xs text-green-500 mt-0.5">+{formatMoney(a.passiveIncome)}/год</div>
                  )}
                </div>
                <div className="text-right">
                  <div className="font-bold text-gray-800">{formatMoney(a.value)}</div>
                  {a.purchasePrice > 0 && (
                    <div className={`text-xs ${a.value >= a.purchasePrice ? 'text-green-500' : 'text-red-400'}`}>
                      {a.value >= a.purchasePrice ? '▲' : '▼'}{' '}
                      {(((a.value - a.purchasePrice) / a.purchasePrice) * 100).toFixed(1)}%
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between text-sm">
            <span className="text-gray-500">Пассивный доход</span>
            <span className="font-bold text-green-600">+{formatMoney(passiveIncome)}/год</span>
          </div>
        </>
      )}
    </div>
  )
}
