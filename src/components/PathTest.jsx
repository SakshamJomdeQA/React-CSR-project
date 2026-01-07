import { useParams, useLocation } from 'react-router-dom'
import '../App.css'

function PathTest() {
  const params = useParams()
  const location = useLocation()

  return (
    <div className="app">
      <header className="app-header">
        <h1>Path Regex Test</h1>
        <p>Testing regex path matching functionality</p>
      </header>
      
      <main className="app-main">
        <div className="card">
          <h2>✅ Route Matched Successfully!</h2>
          <div className="path-info">
            <p className="description">
              <strong>Current Path:</strong> <code>{location.pathname}</code>
            </p>
            <p className="description">
              <strong>Pathname:</strong> <code>{location.pathname}</code>
            </p>
            {Object.keys(params).length > 0 && (
              <div className="params-section">
                <h3>Route Parameters:</h3>
                <ul className="params-list">
                  {Object.entries(params).map(([key, value]) => (
                    <li key={key}>
                      <strong>{key}:</strong> <code>{value}</code>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="regex-info">
              <h3>Regex Pattern Test:</h3>
              <p className="description">
                This route uses regex pattern matching to validate the path.
                The route <code>/path</code> should match and display this page.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default PathTest

