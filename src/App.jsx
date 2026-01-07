import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './components/Home'
import PathTest from './components/PathTest'
import UserProfile from './components/UserProfile'
import Posts from './components/Posts'
import './App.css'

function App() {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/path" element={<PathTest />} />
        <Route path="/user/:id" element={<UserProfile />} />
        <Route path="/posts/:year/:month" element={<Posts />} />
        <Route path="*" element={
          <div className="app">
            <div className="card">
              <h2>404 - Page Not Found</h2>
              <p className="description">The page you're looking for doesn't exist.</p>
            </div>
          </div>
        } />
      </Routes>
    </>
  )
}

export default App

