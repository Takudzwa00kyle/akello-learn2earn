import { ArrowLeft, Home } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui'

function NotFound() {
  const navigate = useNavigate()
  return (
    <section className="not-found-page">
      <span className="not-found-mark">404</span>
      <span className="eyebrow">THIS PATH IS STILL GROWING</span>
      <h1>We can’t find that page.</h1>
      <p>Let’s get you back to your learning and earning journey.</p>
      <div><Button onClick={() => navigate('/')}><Home size={16} /> Back to dashboard</Button><Button variant="outline" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Go back</Button></div>
    </section>
  )
}

export default NotFound