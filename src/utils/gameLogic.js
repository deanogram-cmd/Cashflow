import { pickEvent, EVENT_TYPES } from '../data/events'
import { generateOpportunities } from '../data/opportunities'

export function createInitialState(profession) {
  return {
    screen: 'game',
    playerName: 'Alex',
    profession,
    age: 18,
    year: 1,
    cash: profession.startCash,
    salary: profession.salary,
    expenses: profession.expenses,
    passiveIncome: 0,
    assets: [],
    eventsLog: [],
    currentEvent: null,
    gameStatus: 'playing',
    financialFreedom: false,
    opportunities: generateOpportunities(profession.id),
  }
}

export function calcNetWorth(state) {
  const assetsValue = state.assets.reduce((s, a) => s + (a.value || 0), 0)
  return state.cash + assetsValue
}

export function calcPassiveIncome(assets) {
  return assets.reduce((s, a) => s + (a.passiveIncome || 0), 0)
}

export function advanceYear(state) {
  let newState = { ...state }
  const prof = state.profession
  const logEntries = []

  // 1. Age and year
  newState.age = state.age + 1
  newState.year = state.year + 1

  // 2. Random event
  const event = pickEvent(prof.id)
  newState.currentEvent = event
  let salaryMultiplier = 1
  let eventCashEffect = 0

  if (event.type === EVENT_TYPES.SALARY_RAISE) {
    const raise = prof.id === 'doctor' ? 0.15 : 0.10
    newState.salary = Math.round(state.salary * (1 + raise))
    logEntries.push({ text: `${event.emoji} ${event.title}: зарплата теперь $${newState.salary.toLocaleString()}`, positive: true })
  } else if (event.type === EVENT_TYPES.UNEXPECTED_EXPENSE) {
    eventCashEffect = event.amount
    logEntries.push({ text: `${event.emoji} ${event.title}: ${event.amount.toLocaleString()}`, positive: false })
  } else if (event.type === EVENT_TYPES.BONUS) {
    eventCashEffect = event.amount
    logEntries.push({ text: `${event.emoji} ${event.title}: +$${event.amount.toLocaleString()}`, positive: true })
  } else if (event.type === EVENT_TYPES.MARKET_CRASH) {
    newState.assets = newState.assets.map((a) =>
      a.type === 'stock' ? { ...a, value: Math.round(a.value * 0.8) } : a
    )
    logEntries.push({ text: `${event.emoji} ${event.title}: акции упали на 20%`, positive: false })
  } else if (event.type === EVENT_TYPES.LUCKY_MARKET) {
    const stockAssets = newState.assets.filter((a) => a.type === 'stock')
    if (stockAssets.length > 0) {
      const lucky = stockAssets[Math.floor(Math.random() * stockAssets.length)]
      newState.assets = newState.assets.map((a) =>
        a.id === lucky.id ? { ...a, value: Math.round(a.value * 1.15) } : a
      )
      logEntries.push({ text: `${event.emoji} ${event.title}: ${lucky.name} +15%`, positive: true })
    } else {
      logEntries.push({ text: `${event.emoji} ${event.title}: нет акций для роста`, positive: null })
    }
  } else if (event.type === EVENT_TYPES.LAYOFF) {
    salaryMultiplier = 0.5
    logEntries.push({ text: `${event.emoji} ${event.title}: только 50% зарплаты`, positive: false })
  } else {
    logEntries.push({ text: `${event.emoji} ${event.title}`, positive: null })
  }

  // 3. Update assets annually
  newState.assets = newState.assets.map((a) => {
    if (a.type === 'stock') {
      const change = 0.85 + Math.random() * 0.35 // -15% to +20%
      const newValue = Math.round(a.value * change)
      const dividend = Math.random() < 0.4 ? Math.round(newValue * (0.02 + Math.random() * 0.03)) : 0
      return { ...a, value: newValue, dividendThisYear: dividend }
    }
    if (a.type === 'realEstate') {
      const growth = 1.02 + Math.random() * 0.04
      return { ...a, value: Math.round(a.value * growth) }
    }
    if (a.type === 'startup') {
      const years = (a.yearsLeft || 1) - 1
      if (years <= 0) {
        const success = Math.random() < 0.25
        return {
          ...a,
          yearsLeft: 0,
          status: success ? 'success' : 'failed',
          value: success ? a.purchasePrice * (a.successMultiplier || 5) : 0,
          passiveIncome: 0,
        }
      }
      return { ...a, yearsLeft: years }
    }
    return a
  })

  // Dividends from stocks
  const dividends = newState.assets.reduce((s, a) => s + (a.dividendThisYear || 0), 0)
  if (dividends > 0) {
    logEntries.push({ text: `💵 Дивиденды: +$${dividends.toLocaleString()}`, positive: true })
  }

  // 4. Calculate passive income
  const passiveIncome = calcPassiveIncome(newState.assets)
  newState.passiveIncome = passiveIncome

  // 5. Apply salary, passive income, expenses, event
  const earnedSalary = Math.round(newState.salary * salaryMultiplier)
  const netCashChange = earnedSalary + passiveIncome + dividends - state.expenses + eventCashEffect
  newState.cash = state.cash + netCashChange

  logEntries.unshift({ text: `💼 Зарплата: +$${earnedSalary.toLocaleString()}`, positive: true })
  logEntries.push({ text: `🏠 Расходы: -$${state.expenses.toLocaleString()}`, positive: false })
  if (passiveIncome > 0) {
    logEntries.push({ text: `🏢 Пассивный доход: +$${passiveIncome.toLocaleString()}`, positive: true })
  }

  // 6. New opportunities
  newState.opportunities = generateOpportunities(prof.id)

  // 7. Check goals
  const netWorth = calcNetWorth(newState)
  if (netWorth >= 1000000) {
    newState.gameStatus = 'won'
  } else if (newState.age >= 65 && netWorth < 1000000) {
    newState.gameStatus = 'lost'
    newState.lostReason = 'Вам исполнилось 65 лет, но цель не достигнута'
  } else if (newState.cash <= -10000) {
    newState.gameStatus = 'lost'
    newState.lostReason = 'Банкротство — долги превысили $10,000'
  }

  if (passiveIncome >= state.expenses && !state.financialFreedom) {
    newState.financialFreedom = true
  }

  // 8. Events log (last 5)
  const combinedLog = [...logEntries, ...state.eventsLog].slice(0, 12)
  newState.eventsLog = combinedLog

  return newState
}

export function buyAsset(state, opportunity) {
  if (state.cash < opportunity.price) return null
  const asset = {
    id: `asset-${Date.now()}-${Math.random()}`,
    type: opportunity.type,
    name: opportunity.name,
    value: opportunity.price,
    purchasePrice: opportunity.price,
    passiveIncome: opportunity.passiveIncome || 0,
    dividendRate: opportunity.dividendRate || 0,
    yearsLeft: opportunity.type === 'startup' ? 3 : undefined,
    successMultiplier: opportunity.successMultiplier,
    status: 'active',
  }
  const newAssets = [...state.assets, asset]
  const passiveIncome = calcPassiveIncome(newAssets)
  return {
    ...state,
    cash: state.cash - opportunity.price,
    assets: newAssets,
    passiveIncome,
    eventsLog: [
      { text: `🛒 Куплено: ${opportunity.name} за -$${opportunity.price.toLocaleString()}`, positive: false },
      ...state.eventsLog,
    ].slice(0, 12),
  }
}

export function getRating(state) {
  const netWorth = calcNetWorth(state)
  if (state.cash <= -10000) return { label: 'Банкрот', color: 'text-red-600', bg: 'bg-red-50' }
  if (netWorth >= 3000000) return { label: 'Магнат', color: 'text-yellow-600', bg: 'bg-yellow-50' }
  if (netWorth >= 1000000) return { label: 'Миллионер', color: 'text-green-600', bg: 'bg-green-50' }
  if (state.financialFreedom) return { label: 'Финансово свободен', color: 'text-purple-600', bg: 'bg-purple-50' }
  if (netWorth >= 100000) return { label: 'Средний класс', color: 'text-blue-600', bg: 'bg-blue-50' }
  return { label: 'Выжил', color: 'text-gray-600', bg: 'bg-gray-50' }
}
