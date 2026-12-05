import { NavLink, Route, Routes } from 'react-router-dom'
import Translator from './pages/Translator'
import RandomString from './pages/RandomString'
import Home from './pages/Home'

function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-slate-950 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <NavLink to="/" className="text-xl font-bold">QSkill • Front-End Slab 1</NavLink>
          <nav className="flex gap-2">
            <NavLink to="/translator" className={({isActive}) => `rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-indigo-500' : 'hover:bg-slate-800'}`}>Translator</NavLink>
            <NavLink to="/random" className={({isActive}) => `rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-indigo-500' : 'hover:bg-slate-800'}`}>Random Strings</NavLink>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/translator" element={<Translator />} />
          <Route path="/random" element={<RandomString />} />
        </Routes>
      </main>
    </div>
  )
}
export default App
