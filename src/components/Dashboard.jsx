import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, TrendingUp, Home, ArrowUpRight, RefreshCw, ChevronRight, DollarSign } from 'lucide-react'
import StatCard from './StatCard'
import GoalProgress from './GoalProgress'
import OpportunityCard from './OpportunityCard'
import EventsLog from './EventsLog'
import Portfolio from './Portfolio'
import BottomNav from './BottomNav'
import EndGameModal from './EndGameModal'
import { formatMoney } from '../utils/formatMoney'
import { advanceYear, buyAsset, calcNetWorth } from '../utils/gameLogic'

export default function Dashboard({ initialState, onRestart }) {
  const [state, setState] = useState(initialState)
  const [tab, setTab] = useState('home')
  const [toast, setToast] = useState(null)
  const [isAdvancing, setIsAdvancing] = useState(false)
  const [showEndModal, setShowEndModal] = useState(false)

  const netWorth = calcNetWorth(state)

  function showToast(msg, positive = true) {
    setToast({ msg, positive })
    setTimeout(() => setToast(null), 2500)
  }

  function handleNextYear() {
    if (isAdvancing) return
    setIsAdvancing(true)
    setTimeout(() => {
      const next = advanceYear(state)
      setState(next)
      setIsAdvancing(false)
      if (next.gameStatus !== 'playing') {
        setShowEndModal(true)
      }
    }, 300)
  }

  function handleBuy(opportunity) {
    const next = buyAsset(state, opportunity)
    if (!next) {
      showToast('Недостаточно средств', false)
      return
    }
    setState(next)
    showToast(`Куплено: ${opportunity.name}`, true)
  }

  const prof = state.profession

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className={`bg-gradient-to-br ${prof.gradient} text-white px-4 pt-12 pb-6`}>
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-white/70 text-xs font-medium mb-0.5">{prof.icon} {prof.name}</div>
              <div className="text-2xl font-bold">{state.playerName}</div>
            </div>
            <div className="text-right">
              <div className="text-white/70 text-xs mb-0.5">Год жизни</div>
              <div className="text-3xl font-black">{state.age}</div>
            </div>
          </div>

          {/* Main balance card */}
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4">
            <div className="text-white/70 text-xs mb-1">Баланс</div>
            <motion.div
              key={state.cash}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              className="text-4xl font-black mb-3"
            >
              {formatMoney(state.cash)}
            </motion.div>
            <div className="flex gap-4 text-sm">
              <div>
                <div className="text-white/60 text-xs">Доход/год</div>
                <div className="font-bold">+{formatMoney(state.salary + state.passiveIncome)}</div>
              </div>
              <div>
                <div className="text-white/60 text-xs">Расходы/год</div>
                <div className="font-bold">-{formatMoney(state.expenses)}</div>
              </div>
              <div>
                <div className="text-white/60 text-xs">Чист. капитал</div>
                <div className="font-bold">{formatMoney(netWorth)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 pt-4 space-y-4">

        {/* Current event banner */}
        <AnimatePresence>
          {state.currentEvent && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`rounded-2xl p-4 flex items-center gap-3 ${
                state.currentEvent.isPositive === true ? 'bg-green-50 border border-green-100' :
                state.currentEvent.isPositive === false ? 'bg-red-50 border border-red-100' :
                'bg-gray-50 border border-gray-100'
              }`}
            >
              <div className="text-2xl">{state.currentEvent.emoji}</div>
              <div>
                <div className={`font-bold text-sm ${
                  state.currentEvent.isPositive === true ? 'text-green-700' :
                  state.currentEvent.isPositive === false ? 'text-red-700' : 'text-gray-700'
                }`}>{state.currentEvent.title}</div>
                <div className="text-xs text-gray-500">{state.currentEvent.description}</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs content */}
        {(tab === 'home' || tab === 'goals') && (
          <GoalProgress
            netWorth={netWorth}
            passiveIncome={state.passiveIncome}
            expenses={state.expenses}
            financialFreedom={state.financialFreedom}
          />
        )}

        {(tab === 'home' || tab === 'finance') && (
          <div className="grid grid-cols-2 gap-3">
            <StatCard label="Зарплата" value={formatMoney(state.salary)} sub="в год" icon={DollarSign} bgClass="bg-green-50" iconColor="text-green-600" colorClass="text-green-600" />
            <StatCard label="Пассивный доход" value={formatMoney(state.passiveIncome)} sub="в год" icon={TrendingUp} bgClass="bg-blue-50" iconColor="text-blue-600" colorClass="text-blue-600" />
            <StatCard label="Расходы" value={formatMoney(state.expenses)} sub="в год" icon={Wallet} bgClass="bg-red-50" iconColor="text-red-500" colorClass="text-red-500" />
            <StatCard label="Чистый капитал" value={formatMoney(netWorth)} sub="деньги + активы" icon={ArrowUpRight} bgClass="bg-purple-50" iconColor="text-purple-600" colorClass="text-purple-700" />
          </div>
        )}

        {/* Opportunities */}
        {tab === 'home' && (
          <>
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-800">Возможности года</h3>
              <span className="text-xs text-gray-400">Год {state.year}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {state.opportunities.map((opp) => (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  canAfford={state.cash >= opp.price}
                  onBuy={handleBuy}
                />
              ))}
            </div>
          </>
        )}

        {(tab === 'home' || tab === 'assets') && (
          <Portfolio assets={state.assets} passiveIncome={state.passiveIncome} />
        )}

        {(tab === 'home' || tab === 'finance') && (
          <EventsLog events={state.eventsLog} />
        )}

        {tab === 'profile' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="text-5xl mb-3">{prof.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{state.playerName}</h3>
            <div className="text-gray-500 mb-4">{prof.name} · Возраст {state.age}</div>
            <div className="grid grid-cols-2 gap-3 text-left mb-6">
              {[
                { l: 'Год игры', v: state.year },
                { l: 'Активов', v: state.assets.length },
                { l: 'Баланс', v: formatMoney(state.cash) },
                { l: 'Капитал', v: formatMoney(netWorth) },
              ].map(({ l, v }) => (
                <div key={l} className="bg-gray-50 rounded-xl p-3">
                  <div className="text-xs text-gray-400">{l}</div>
                  <div className="font-bold text-gray-800">{v}</div>
                </div>
              ))}
            </div>
            <button
              onClick={onRestart}
              className="flex items-center gap-2 mx-auto text-gray-500 hover:text-red-500 transition-colors text-sm"
            >
              <RefreshCw className="w-4 h-4" /> Начать заново
            </button>
          </div>
        )}
      </div>

      {/* Next Year button */}
      <div className="fixed bottom-16 left-0 right-0 px-4 z-30">
        <div className="max-w-2xl mx-auto">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNextYear}
            disabled={isAdvancing || state.gameStatus !== 'playing'}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white text-lg font-black rounded-2xl shadow-xl shadow-blue-200 flex items-center justify-center gap-3 disabled:opacity-70"
          >
            {isAdvancing ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}>
                  <RefreshCw className="w-5 h-5" />
                </motion.div>
                Считаем год...
              </>
            ) : (
              <>
                Следующий год
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-32 left-1/2 -translate-x-1/2 px-5 py-3 rounded-2xl text-white text-sm font-semibold shadow-xl z-50 ${
              toast.positive ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            {toast.positive ? '✓ ' : '✗ '}{toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* End game modal */}
      {showEndModal && (
        <EndGameModal
          state={state}
          onRestart={onRestart}
          onContinue={() => setShowEndModal(false)}
        />
      )}

      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}
