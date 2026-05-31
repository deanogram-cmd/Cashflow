export const OPPORTUNITY_TEMPLATES = {
  stock: [
    { name: 'Акции Tesla', price: 2000, passiveIncome: 0, dividendRate: 0.02 },
    { name: 'Акции Apple', price: 3000, passiveIncome: 0, dividendRate: 0.03 },
    { name: 'Индексный фонд S&P500', price: 1500, passiveIncome: 0, dividendRate: 0.025 },
    { name: 'Акции Amazon', price: 4000, passiveIncome: 0, dividendRate: 0.01 },
    { name: 'Акции Nvidia', price: 2500, passiveIncome: 0, dividendRate: 0.015 },
  ],
  realEstate: [
    { name: 'Квартира-студия', price: 20000, passiveIncome: 2400 },
    { name: 'Парковочное место', price: 8000, passiveIncome: 1200 },
    { name: 'Коммерческая площадь', price: 35000, passiveIncome: 4800 },
    { name: 'Загородный дом', price: 50000, passiveIncome: 6000 },
    { name: 'Гараж', price: 5000, passiveIncome: 720 },
  ],
  startup: [
    { name: 'Инвестиция в ИИ-стартап', price: 5000, successMultiplier: 5 },
    { name: 'Финтех-стартап', price: 7500, successMultiplier: 4 },
    { name: 'Биотех-стартап', price: 10000, successMultiplier: 6 },
    { name: 'Крипто-проект', price: 3000, successMultiplier: 8 },
    { name: 'EdTech стартап', price: 6000, successMultiplier: 5 },
  ],
}

export function generateOpportunities(professionId) {
  const isProgrammer = professionId === 'programmer'
  const pool = []

  // Always include one of each type, but programmers get extra startup slot
  const types = isProgrammer
    ? ['stock', 'startup', 'startup']
    : ['stock', 'realEstate', 'startup']

  return types.map((type) => {
    const templates = OPPORTUNITY_TEMPLATES[type]
    const tpl = templates[Math.floor(Math.random() * templates.length)]
    return {
      id: `${type}-${Date.now()}-${Math.random()}`,
      type,
      ...tpl,
      yearsLeft: type === 'startup' ? 3 : undefined,
      status: 'active',
    }
  })
}
