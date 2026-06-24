import { useEffect, useState } from 'react'
import { getData } from '../api'
import GameCard from '../components/GameCard'
import StateMessage from '../components/StateMessage'

function Games() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [searchText, setSearchText] = useState('')
  const [genre, setGenre] = useState('')
  const [games, setGames] = useState([])
  const [genres, setGenres] = useState([])
  const [hasNext, setHasNext] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getData('/genres', { page_size: 30 })
      .then((data) => setGenres(data.results || []))
      .catch(() => setGenres([]))
  }, [])

  useEffect(() => {
    setLoading(true)
    setError('')

    getData('/games', {
      page,
      page_size: 12,
      search,
      genres: genre,
    })
      .then((data) => {
        setGames(data.results || [])
        setHasNext(Boolean(data.next))
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [page, search, genre])

  function handleSearch(event) {
    event.preventDefault()
    setPage(1)
    setSearch(searchText.trim())
  }

  function handleGenre(event) {
    setPage(1)
    setGenre(event.target.value)
  }

  return (
    <>
      <h1>Games</h1>

      <form className="filters" onSubmit={handleSearch}>
        <label className="field">
          <span>Search</span>
          <input
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Game name"
          />
        </label>
        <label className="field">
          <span>Genre</span>
          <select value={genre} onChange={handleGenre}>
            <option value="">All genres</option>
            {genres.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <button className="button" type="submit">
          Search
        </button>
      </form>

      <StateMessage loading={loading} error={error} empty={!loading && games.length === 0} />
      <div className="grid">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      <div className="pager">
        <button className="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>Page {page}</span>
        <button className="button" disabled={!hasNext} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </>
  )
}

export default Games
