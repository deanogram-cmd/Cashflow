import { Home, Briefcase, BarChart2, Target, User } from 'lucide-react'

const TABS = [
  { id: 'home', label: 'Главная', Icon: Home },
  { id: 'assets', label: 'Активы', Icon: Briefcase },
  { id: 'finance', label: 'Финансы', Icon: BarChart2 },
  { id: 'goals', label: 'Цели', Icon: Target },
  { id: 'profile', label: 'Профиль', Icon: User },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 pb-safe z-40">
      <div className="max-w-2xl mx-auto flex items-center justify-around">
        {TABS.map(({ id, label, Icon }) => {
          const isActive = active === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`flex flex-col items-center py-3 px-3 transition-colors ${
                isActive ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-xs font-medium">{label}</span>
              {isActive && <div className="w-1 h-1 bg-blue-600 rounded-full mt-0.5" />}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
