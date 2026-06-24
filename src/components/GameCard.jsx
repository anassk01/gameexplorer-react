import { Link } from 'react-router-dom'

function GameCard({ game }) {
  return (
    <Link className="card" to={`/games/${game.id}`}>
      {game.background_image ? (
        <img src={game.background_image} alt={game.name} />
      ) : (
        <div className="placeholder">No image</div>
      )}
      <div className="card-body">
        <h3>{game.name}</h3>
        <p className="info">Rating: {game.rating || 'N/A'}</p>
        <p className="info">Released: {game.released || 'Unknown'}</p>
      </div>
    </Link>
  )
}

export default GameCard
