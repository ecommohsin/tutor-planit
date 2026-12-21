import { Route, Routes } from 'react-router-dom'
import TutorList from './TutorList'
import TutorPage from './TutorPage'

// Routes decide which page to show for each URL.
function App() {
  return (
    <Routes>
      <Route path="/" element={<TutorList />} />
      <Route path="/tutors/:id" element={<TutorPage />} />
    </Routes>
  )
}

export default App
