import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import CreatePoll from './pages/CreatePoll'
import ShareLink from './pages/ShareLink'
import RespondPoll from './pages/RespondPoll'
import Results from './pages/Results'

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<CreatePoll />} />
          <Route path="/poll/:id/created" element={<ShareLink />} />
          <Route path="/poll/:id" element={<RespondPoll />} />
          <Route path="/poll/:id/results" element={<Results />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
