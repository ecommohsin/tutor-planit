import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Tutor } from './Tutor'

function TutorPage() {
  // Reads the :id part of the URL, for example "2" from /tutors/2.
  const { id } = useParams()
  const [tutor, setTutor] = useState<Tutor | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Runs again whenever the id in the URL changes.
  useEffect(() => {
    fetch(`http://localhost:5155/api/tutors/${id}`)
      .then((response) => {
        if (response.status === 404) {
          setNotFound(true)
          return null
        }
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        return response.json() as Promise<Tutor>
      })
      .then((data) => {
        if (data) setTutor(data)
      })
      .catch((err: Error) => setError(err.message))
  }, [id])

  if (error) {
    return <p>Could not load tutor: {error}</p>
  }

  if (notFound) {
    return (
      <main>
        <p>No tutor found with id {id}.</p>
        <Link to="/">Back to all tutors</Link>
      </main>
    )
  }

  if (!tutor) {
    return <p>Loading...</p>
  }

  return (
    <main>
      <h1>{tutor.name}</h1>
      <p>Subject: {tutor.subject}</p>
      <p>Hourly rate: {tutor.hourlyRate}/hr</p>
      <p>Rating: {tutor.rating}</p>
      <p>{tutor.bio}</p>
      <Link to="/">Back to all tutors</Link>
    </main>
  )
}

export default TutorPage
