import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getData, textFromHtml } from '../api'
import GameCard from '../components/GameCard'
import StateMessage from '../components/StateMessage'

function CreatorDetails() {
  const { id } = useParams()
  const [creator, setCreator] = useState(null)
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')

    Promise.all([
      getData(`/creators/${id}`),
      getData('/games', { creators: id, page_size: 6 }),
    ])
      .then(([creatorData, gamesData]) => {
        setCreator(creatorData)
        setGames(gamesData.results || [])
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const description = textFromHtml(creator?.description) || 'No description available.'

  return (
    <>
      <StateMessage loading={loading} error={error} empty={!loading && !creator} />

      {creator && (
        <>
          <section className="details">
            {creator.image ? (
              <img className="avatar" src={creator.image} alt={creator.name} />
            ) : (
              <div className="placeholder avatar">No image</div>
            )}
            <div className="panel">
              <h1>{creator.name}</h1>
              <p className="info">{creator.games_count || 0} games</p>
              <p className="description">{description}</p>
            </div>
          </section>

          <h2>Games</h2>
          <StateMessage empty={games.length === 0} />
          <div className="grid">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </>
      )}
    </>
  )
}

export default CreatorDetails
