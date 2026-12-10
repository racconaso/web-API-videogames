import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import { API_URL } from './config'

import HomePage from './pages/home'
import QuienesSomosPage from './pages/quienes-somos'
import NotFoundPage from './pages/not-found'
import CharacterDetailsPage from './pages/character-details'

import Header from './components/Header'

const App = () => {
  const [characters, setCharacters] = useState([])
  const [games, setGames] = useState([])
  const [franchises, setFranchises] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [limit, setLimit] = useState(10)
  const [filter, setFilter] = useState('')
  const [game, setGame] = useState('')
  const [franchise, setFranchise] = useState('')

  // Listas para los selectores (solo al montar)
  useEffect(() => {
    const controller = new AbortController()

    fetch(`${API_URL}/api/games`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => setGames(data.data))
      .catch((err) => {
        if (err.name !== 'AbortError') setGames([])
      })

    fetch(`${API_URL}/api/franchises`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => setFranchises(data.data))
      .catch((err) => {
        if (err.name !== 'AbortError') setFranchises([])
      })

    return () => controller.abort()
  }, [])

  // Personajes: se vuelve a pedir cuando cambian filtros o límite
  useEffect(() => {
    const controller = new AbortController()
    const params = new URLSearchParams({ limit: String(limit) })
    if (filter) params.set('q', filter)
    if (game) params.set('game', game)
    if (franchise) params.set('franchise', franchise)

    setLoading(true)
    setError(null)

    fetch(`${API_URL}/api/characters?${params}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Fallo al obtener los personajes')
        return res.json()
      })
      .then((data) => {
        setCharacters(data.data)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message)
        setLoading(false)
      })

    return () => controller.abort()
  }, [limit, filter, game, franchise])

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              characters={characters}
              games={games}
              franchises={franchises}
              filter={filter}
              setFilter={setFilter}
              game={game}
              setGame={setGame}
              franchise={franchise}
              setFranchise={setFranchise}
              limit={limit}
              setLimit={setLimit}
              loading={loading}
              error={error}
            />
          }
        />
        <Route path="/character/:id" element={<CharacterDetailsPage />} />
        <Route path="/quienes-somos" element={<QuienesSomosPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

export default App
