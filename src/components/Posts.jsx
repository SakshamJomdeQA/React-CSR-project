import { useParams, useLocation } from 'react-router-dom'
import '../App.css'

function Posts() {
  const { year, month } = useParams()
  const location = useLocation()

  return (
    <div className="app">
      <header className="app-header">
        <h1>Posts Archive</h1>
        <p>Nested route with multiple parameters</p>
      </header>
      
      <main className="app-main">
        <div className="card">
          <h2>Posts for {month}/{year}</h2>
          <div className="path-info">
            <p className="description">
              <strong>Current Path:</strong> <code>{location.pathname}</code>
            </p>
            <div className="params-section">
              <h3>Route Parameters:</h3>
              <ul className="params-list">
                <li><strong>Year:</strong> <code>{year}</code></li>
                <li><strong>Month:</strong> <code>{month}</code></li>
              </ul>
            </div>
            <div className="regex-info">
              <h3>Nested Route Pattern:</h3>
              <p className="description">
                This route uses the pattern <code>/posts/:year/:month</code> with 
                multiple dynamic parameters. You can test with different year/month values.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Posts

