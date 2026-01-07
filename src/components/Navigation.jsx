import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  const location = useLocation()

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          Home
        </Link>
        <Link 
          to="/path" 
          className={`nav-link ${location.pathname === '/path' ? 'active' : ''}`}
        >
          /path (Regex Test)
        </Link>
        <Link 
          to="/user/123" 
          className={`nav-link ${location.pathname.startsWith('/user/') ? 'active' : ''}`}
        >
          /user/:id (Dynamic)
        </Link>
        <Link 
          to="/posts/2024/01" 
          className={`nav-link ${location.pathname.startsWith('/posts/') ? 'active' : ''}`}
        >
          /posts/:year/:month (Nested)
        </Link>
      </div>
    </nav>
  )
}

export default Navigation

