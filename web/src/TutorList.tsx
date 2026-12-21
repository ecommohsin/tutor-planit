import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Tutor } from './Tutor'

function TutorList() {
  const [tutors, setTutors] = useState<Tutor[]>([])
  const [error, setError] = useState<string | null>(null)
  // The subject the student picked. '' means "All subjects".
  const [subject, setSubject] = useState('')

  // Runs after the first render, and again whenever subject changes.
  useEffect(() => {
    // Only add ?subject= when a subject is picked. encodeURIComponent keeps the value safe in a URL.
    const url = subject
      ? `http://localhost:5155/api/tutors?subject=${encodeURIComponent(subject)}`
      : 'http://localhost:5155/api/tutors'

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        return response.json() as Promise<Tutor[]>
      })
      .then((data) => setTutors(data))
      .catch((err: Error) => setError(err.message))
  }, [subject])

  if (error) {
    return <p>Could not load tutors: {error}</p>
  }

  return (
    <main>
      <h1>Tutor Planit</h1>
      <label>
        Subject{' '}
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">All subjects</option>
          <option value="Maths">Maths</option>
          <option value="Physics">Physics</option>
          <option value="English">English</option>
        </select>
      </label>
      <ul>
        {tutors.map((tutor) => (
          <li key={tutor.id}>
            {/* Link goes to the profile page for this tutor's id */}
            <Link to={`/tutors/${tutor.id}`}>
              <strong>{tutor.name}</strong>
            </Link>{' '}
            · {tutor.subject} · {tutor.hourlyRate}/hr · Rating {tutor.rating}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default TutorList
