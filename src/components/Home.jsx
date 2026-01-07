import { useState } from 'react'
import '../App.css'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="app-header">
        <h1>React CSR Static Project</h1>
        <p>A modern client-side rendered React application</p>
      </header>
      
      <main className="app-main">
        <div className="card">
          <h2>Welcome to React + Vite</h2>
          <p className="description">
            This is a static React application built with Vite for optimal performance.
            All rendering happens on the client side.
          </p>
          
          <div className="counter-section">
            <button 
              className="counter-button"
              onClick={() => setCount((count) => count + 1)}
            >
              Count is {count}
            </button>
            <p className="counter-hint">
              Click the button to test React state management
            </p>
          </div>
        </div>

        <div className="features">
          <div className="feature-card">
            <h3>⚡ Fast</h3>
            <p>Powered by Vite for instant HMR and optimized builds</p>
          </div>
          <div className="feature-card">
            <h3>📦 Static</h3>
            <p>Builds to static HTML/CSS/JS files for easy deployment</p>
          </div>
          <div className="feature-card">
            <h3>🎨 Modern</h3>
            <p>Built with React 18 and modern JavaScript features</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home

