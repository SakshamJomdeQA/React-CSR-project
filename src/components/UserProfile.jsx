import { useParams, useLocation } from 'react-router-dom'
import '../App.css'

function UserProfile() {
  const { id } = useParams()
  const location = useLocation()

  return (
    <div className="app">
      <header className="app-header">
        <h1>User Profile</h1>
        <p>Dynamic route with parameter</p>
      </header>
      
      <main className="app-main">
        <div className="card">
          <h2>User ID: {id}</h2>
          <div className="path-info">
            <p className="description">
              <strong>Current Path:</strong> <code>{location.pathname}</code>
            </p>
            <p className="description">
              <strong>User ID Parameter:</strong> <code>{id}</code>
            </p>
            <div className="regex-info">
              <h3>Dynamic Route Pattern:</h3>
              <p className="description">
                This route uses the pattern <code>/user/:id</code> where <code>:id</code> 
                is a dynamic parameter that matches any value.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default UserProfile

