import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/home/Home'
import Player from '../pages/player/Player'
import Heroes from '../pages/heroes/Heroes'
import Highlights from '../pages/highlights/Highlights'
import Contact from '../pages/contact/Contact'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/player" element={<Player />} />
        <Route path="/heroes" element={<Heroes />} />
        <Route path="/highlights" element={<Highlights />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}
