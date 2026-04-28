import { Link } from "react-router"

function normalizeImagePath(image) {
  return image?.startsWith("./") ? image.slice(1) : image
}

function Post({ id_post, title, date, image }) {
  return (
    <Link className="post-link" to={`/blog/${id_post}`}>
      <div className="post">
        <img src={normalizeImagePath(image)} alt={title} />

        <div className="post-info">
          <p className="date">{date?.slice(0, 10)}</p>
          <h2>{title}</h2>
        </div>
      </div>
    </Link>
  )
}

export default Post