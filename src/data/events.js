export const EVENT_TYPES = {
  SALARY_RAISE: 'salary_raise',
  UNEXPECTED_EXPENSE: 'unexpected_expense',
  BONUS: 'bonus',
  MARKET_CRASH: 'market_crash',
  LUCKY_MARKET: 'lucky_market',
  LAYOFF: 'layoff',
  NOTHING: 'nothing',
}

export const EVENTS = [
  {
    type: EVENT_TYPES.SALARY_RAISE,
    title: 'Повышение зарплаты',
    description: 'Ваши заслуги оценили по достоинству!',
    emoji: '🎉',
    isPositive: true,
    weight: 15,
  },
  {
    type: EVENT_TYPES.UNEXPECTED_EXPENSE,
    title: 'Непредвиденные расходы',
    description: 'Сломался автомобиль, пришлось потратиться.',
    emoji: '🔧',
    isPositive: false,
    weight: 15,
    amount: -1000,
  },
  {
    type: EVENT_TYPES.BONUS,
    title: 'Годовая премия',
    description: 'Компания выплатила премию по итогам года.',
    emoji: '💰',
    isPositive: true,
    weight: 20,
    amount: 1500,
  },
  {
    type: EVENT_TYPES.MARKET_CRASH,
    title: 'Рыночный кризис',
    description: 'Рынки рухнули. Акции потеряли в стоимости.',
    emoji: '📉',
    isPositive: false,
    weight: 8,
  },
  {
    type: EVENT_TYPES.LUCKY_MARKET,
    title: 'Удачный год на рынке',
    description: 'Один из ваших активов резко вырос в цене!',
    emoji: '📈',
    isPositive: true,
    weight: 12,
  },
  {
    type: EVENT_TYPES.LAYOFF,
    title: 'Временное увольнение',
    description: 'Сокращение штата. В этом году только 50% зарплаты.',
    emoji: '😟',
    isPositive: false,
    weight: 7,
  },
  {
    type: EVENT_TYPES.NOTHING,
    title: 'Спокойный год',
    description: 'Никаких сюрпризов. Всё идёт по плану.',
    emoji: '😌',
    isPositive: null,
    weight: 23,
  },
]

export function pickEvent(professionId) {
  const isTeacher = professionId === 'teacher'
  const isOffice = professionId === 'office'

  const weightedEvents = EVENTS.map((e) => {
    let w = e.weight
    if (isTeacher && !e.isPositive) w = Math.round(w * 0.7)
    if (isOffice && e.type === EVENT_TYPES.SALARY_RAISE) w = Math.round(w * 1.5)
    return { ...e, w }
  })

  const total = weightedEvents.reduce((s, e) => s + e.w, 0)
  let rand = Math.random() * total
  for (const e of weightedEvents) {
    rand -= e.w
    if (rand <= 0) return e
  }
  return EVENTS[EVENTS.length - 1]
}
