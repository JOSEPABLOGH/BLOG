import { useState, useEffect } from "react";
import Post from "./Post";
import NewPost from "./components/NewPost";
import "./Blog.css";

function Blog() {
  const [search, setSearch] = useState("");
  const [entries, setEntries] = useState([
    { id_post: 0, title: "", date: "", image: "", text: "", id_author: 0 },
  ]);
  const [showForm, setShowForm] = useState(false);

  const fetchPosts = () => {
    fetch("http://localhost:8000/posts")
      .then((res) => res.json())
      .then((posts) => setEntries(posts));
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const filteredPosts = entries.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <h1>BLOG DE PELÍCULAS</h1>

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Cancelar" : "Nuevo Post"}
      </button>

      {showForm && (
        <NewPost
          onCreated={() => {
            fetchPosts();
            setShowForm(false);
          }}
        />
      )}

      <div className="search-box">
        <label>Buscar por título:</label>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="posts-grid">
        {filteredPosts.map((post) => (
          <Post
            key={post.id_post}
            id_post={post.id_post}
            title={post.title}
            date={post.date}
            image={post.image}
          />
        ))}
      </div>
    </div>
  );
}

export default Blog;
