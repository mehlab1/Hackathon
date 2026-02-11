import { Link } from 'react-router-dom'
import '../styles/Home.css'

function Home({ session }) {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Hackathon</h1>
        <p>Your React + Supabase application</p>
        
        {session ? (
          <div className="home-actions">
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className="home-actions">
            <Link to="/login" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
