import { motion, AnimatePresence } from 'framer-motion'
import { Clock } from 'lucide-react'

export default function EventsLog({ events }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
          <Clock className="w-4 h-4 text-gray-600" />
        </div>
        <span className="font-semibold text-gray-800">Последние события</span>
      </div>
      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {events.slice(0, 8).map((entry, i) => (
            <motion.div
              key={entry.text + i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center justify-between text-sm py-1.5 border-b border-gray-50 last:border-0"
            >
              <span className="text-gray-600">{entry.text}</span>
              {entry.positive === true && <span className="text-green-500 font-semibold text-xs">✓</span>}
              {entry.positive === false && <span className="text-red-400 font-semibold text-xs">↓</span>}
            </motion.div>
          ))}
        </AnimatePresence>
        {events.length === 0 && (
          <p className="text-gray-400 text-sm text-center py-4">Нет событий</p>
        )}
      </div>
    </div>
  )
}
