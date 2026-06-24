import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getData, textFromHtml } from '../api'
import StateMessage from '../components/StateMessage'

function GameDetails() {
  const { id } = useParams()
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')

    getData(`/games/${id}`)
      .then((data) => setGame(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const genres = game?.genres?.map((item) => item.name).join(', ') || 'Unknown'
  const platforms = game?.platforms?.map((item) => item.platform.name).join(', ') || 'Unknown'
  const description = textFromHtml(game?.description) || 'No description available.'

  return (
    <>
      <StateMessage loading={loading} error={error} empty={!loading && !game} />

      {game && (
        <section className="details">
          {game.background_image ? (
            <img src={game.background_image} alt={game.name} />
          ) : (
            <div className="placeholder">No image</div>
          )}
          <div className="panel">
            <h1>{game.name}</h1>
            <p className="info">Rating: {game.rating || 'N/A'}</p>
            <p className="info">Released: {game.released || 'Unknown'}</p>
            <p className="info">Genres: {genres}</p>
            <p className="info">Platforms: {platforms}</p>
            <p className="description">{description}</p>
            <Link className="button" to={`/games/${id}/developers-team`}>
              View Developers
            </Link>
          </div>
        </section>
      )}
    </>
  )
}

export default GameDetails
