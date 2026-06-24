import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getData } from '../api'
import GameCard from '../components/GameCard'
import StateMessage from '../components/StateMessage'

function Home() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getData('/games', { page_size: 6, ordering: '-added' })
      .then((data) => setGames(data.results || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <section className="hero">
        <div>
          <h1>Find your next game</h1>
          <p>Explore games, creators, genres, ratings, and release dates from RAWG.</p>
          <Link className="button" to="/games">
            Browse Games
          </Link>
        </div>
      </section>

      <section>
        <h2>Trending Games</h2>
        <StateMessage loading={loading} error={error} empty={!loading && games.length === 0} />
        <div className="grid">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
