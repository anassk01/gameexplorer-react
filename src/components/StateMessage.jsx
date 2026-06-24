function StateMessage({ loading, error, empty }) {
  if (loading) {
    return <p className="state">Loading...</p>
  }

  if (error) {
    return <p className="state error">{error}</p>
  }

  if (empty) {
    return <p className="state">No results found.</p>
  }

  return null
}

export default StateMessage
