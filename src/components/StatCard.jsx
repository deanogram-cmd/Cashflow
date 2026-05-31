import { motion } from 'framer-motion'

export default function StatCard({ label, value, sub, icon: Icon, colorClass = 'text-gray-800', bgClass = 'bg-blue-50', iconColor = 'text-blue-600' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</span>
        {Icon && (
          <div className={`w-8 h-8 rounded-xl ${bgClass} flex items-center justify-center`}>
            <Icon className={`w-4 h-4 ${iconColor}`} />
          </div>
        )}
      </div>
      <div className={`text-2xl font-bold ${colorClass} leading-none`}>{value}</div>
      {sub && <div className="text-xs text-gray-400 mt-1">{sub}</div>}
    </motion.div>
  )
}
