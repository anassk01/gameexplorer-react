import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getData } from '../api'
import StateMessage from '../components/StateMessage'

function Creators() {
  const [creators, setCreators] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getData('/creators', { page_size: 24 })
      .then((data) => setCreators(data.results || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <h1>Creators</h1>
      <StateMessage loading={loading} error={error} empty={!loading && creators.length === 0} />
      <div className="grid">
        {creators.map((creator) => (
          <Link className="card" key={creator.id} to={`/creators/${creator.id}`}>
            {creator.image ? (
              <img className="avatar" src={creator.image} alt={creator.name} />
            ) : (
              <div className="placeholder avatar">No image</div>
            )}
            <div className="card-body">
              <h3>{creator.name}</h3>
              <p className="info">{creator.games_count || 0} games</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

export default Creators
