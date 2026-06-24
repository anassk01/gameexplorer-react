import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getData } from '../api'
import StateMessage from '../components/StateMessage'

function DevelopersTeam() {
  const { id } = useParams()
  const [team, setTeam] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')

    getData(`/games/${id}/development-team`, { page_size: 30 })
      .then((data) => setTeam(data.results || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  return (
    <>
      <h1>Development Team</h1>
      <StateMessage loading={loading} error={error} empty={!loading && team.length === 0} />
      <div className="grid">
        {team.map((person) => {
          const roles = person.positions?.map((item) => item.name).join(', ') || 'Creator'

          return (
            <article className="card" key={person.id}>
              {person.image ? (
                <img className="avatar" src={person.image} alt={person.name} />
              ) : (
                <div className="placeholder avatar">No image</div>
              )}
              <div className="card-body">
                <h3>{person.name}</h3>
                <p className="info">Role: {roles}</p>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}

export default DevelopersTeam
