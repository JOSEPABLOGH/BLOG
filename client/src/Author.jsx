import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import "./Blog.css"

function Author() {
  const { id_author } = useParams()
  const [author, setAuthor] = useState(null)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`http://localhost:8000/authors/${id_author}`, {
      credentials: 'include',
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("No se pudo cargar la informacion del autor")
        }

        return res.json()
      })
      .then((data) => setAuthor(data))
      .catch(() => setError("No se pudo cargar la informacion del autor"))
  }, [id_author])

  if (error) {
    return <div className="detail-container">{error}</div>
  }

  if (!author) {
    return <div className="detail-container">Cargando autor...</div>
  }

  return (
    <div className="detail-container author-card">
      <h1>{author.name} {author.lastname}</h1>
      <p><strong>ID del autor:</strong> {author.id_author}</p>
      <p><strong>Fecha de nacimiento:</strong> {author.date_of_birth?.slice(0, 10)}</p>
      <p><strong>Email:</strong> {author.email}</p>
      <p><strong>Teléfono:</strong> {author.phone_number}</p>
    </div>
  )
}

export default Author