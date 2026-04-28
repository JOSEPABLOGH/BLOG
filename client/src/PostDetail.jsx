import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import "./Blog.css"

function normalizeImagePath(image) {
  return image?.startsWith("./") ? image.slice(1) : image
}

function PostDetail() {
  const { id_post } = useParams()
  const [post, setPost] = useState(null)
  const [authorName, setAuthorName] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    fetch(`http://localhost:8000/posts/${id_post}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("No se pudo cargar el post")
        }

        return res.json()
      })
      .then((data) => {
        setPost(data)

        if (data.author_name || data.name) {
          const firstName = data.author_name || data.name || ""
          const lastName = data.author_lastname || data.lastname || ""
          setAuthorName(`${firstName} ${lastName}`.trim())
          return
        }

        if (data.id_author) {
          fetch(`http://localhost:8000/authors/${data.id_author}`)
            .then((res) => {
              if (!res.ok) {
                throw new Error("No se pudo cargar el autor")
              }

              return res.json()
            })
            .then((author) => setAuthorName(`${author.name} ${author.lastname}`.trim()))
            .catch(() => setAuthorName("Autor no disponible"))
        }
      })
      .catch(() => setError("No se pudo cargar el post"))
  }, [id_post])

  if (error) {
    return <div className="detail-container">{error}</div>
  }

  if (!post) {
    return <div className="detail-container">Cargando post...</div>
  }

  return (
    <div className="detail-container">
      {post.image && (
        <img className="detail-image" src={normalizeImagePath(post.image)} alt={post.title} />
      )}
      <h1>{post.title}</h1>
      <div className="detail-meta">
        <h2>
          Escrito por:{" "}
          <Link className="author-link" to={`/author/${post.id_author}`}>
            {authorName || `Autor ${post.id_author}`}
          </Link>
        </h2>
        <h2>{post.date?.slice(0, 10)}</h2>
      </div>
      <p className="detail-text">{post.text}</p>
    </div>
  )
}

export default PostDetail