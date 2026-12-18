import { useEffect, useState } from 'react'
import type { Tutor } from './Tutor'

function App() {
  const [tutors, setTutors] = useState<Tutor[]>([])
  const [error, setError] = useState<string | null>(null)

  // Runs once after the first render, because of the empty [] at the end.
  useEffect(() => {
    fetch('http://localhost:5155/api/tutors')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        return response.json() as Promise<Tutor[]>
      })
      .then((data) => setTutors(data))
      .catch((err: Error) => setError(err.message))
  }, [])

  if (error) {
    return <p>Could not load tutors: {error}</p>
  }

  return (
    <main>
      <h1>Tutor Planit</h1>
      <ul>
        {tutors.map((tutor) => (
          <li key={tutor.id}>
            <strong>{tutor.name}</strong> · {tutor.subject} · {tutor.hourlyRate}/hr · Rating {tutor.rating}
            <p>{tutor.bio}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
