import { useState } from 'react'
import StartScreen from './components/StartScreen'
import ProfessionSelect from './components/ProfessionSelect'
import Dashboard from './components/Dashboard'
import { createInitialState } from './utils/gameLogic'

export default function App() {
  const [screen, setScreen] = useState('start') // 'start' | 'profession' | 'game'
  const [gameState, setGameState] = useState(null)

  function handleSelectProfession(prof) {
    const state = createInitialState(prof)
    setGameState(state)
    setScreen('game')
  }

  function handleRestart() {
    setGameState(null)
    setScreen('start')
  }

  if (screen === 'start') return <StartScreen onStart={() => setScreen('profession')} />
  if (screen === 'profession') return <ProfessionSelect onSelect={handleSelectProfession} onBack={() => setScreen('start')} />
  if (screen === 'game' && gameState) return <Dashboard initialState={gameState} onRestart={handleRestart} />

  return null
}
