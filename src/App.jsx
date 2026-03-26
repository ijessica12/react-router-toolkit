import { Routes, Route, NavLink } from 'react-router-dom'
import Home     from './pages/Home'
import About    from './pages/About'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <nav style={{
        display: 'flex',
        gap: '1.5rem',
        padding: '1rem 2rem',
        background: '#1e3a5f',
        alignItems: 'center',
      }}>
        <span style={{ color: 'white', fontWeight: 'bold', marginRight: 'auto' }}>
          React Router Demo
        </span>
        <NavLink to='/'      style={navStyle} end>Home</NavLink>
        <NavLink to='/about' style={navStyle}>About</NavLink>
      </nav>

      <Routes>
        <Route path='/'       element={<Home />} />
        <Route path='/about'  element={<About />} />
        <Route path='*'       element={<NotFound />} />
      </Routes>
    </>
  )
}

const navStyle = ({ isActive }) => ({
  color: isActive ? '#93c5fd' : 'white',
  fontWeight: isActive ? 'bold' : 'normal',
  textDecoration: 'none',
  fontSize: '1rem',
})
