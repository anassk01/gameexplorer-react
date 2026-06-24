import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import CreatorDetails from './pages/CreatorDetails'
import Creators from './pages/Creators'
import DevelopersTeam from './pages/DevelopersTeam'
import GameDetails from './pages/GameDetails'
import Games from './pages/Games'
import Home from './pages/Home'

function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/games/:id" element={<GameDetails />} />
          <Route path="/games/:id/developers-team" element={<DevelopersTeam />} />
          <Route path="/creators" element={<Creators />} />
          <Route path="/creators/:id" element={<CreatorDetails />} />
        </Routes>
      </main>
    </>
  )
}

export default App
