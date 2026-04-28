import {Routes, Route } from "react-router"
import { Link } from "react-router"
import { useNavigate } from "react-router"
import Home from "./Home"
import Blog from "./Blog"
import Contact from "./Contact"
import PostDetail from "./PostDetail"
import Author from "./Author"
import Login from "./components/Login"
import "./App.css"

function App() {
  const navigate = useNavigate()

  const handleLogout = () => {
    fetch("http://localhost:8000/logout", {
      method: "GET",
      credentials: "include",
    })
      .finally(() => {
        navigate("/")
      })
  }

  return (
    <>                        
      <nav>
        <ul>
          <li><Link to="/Home">Home</Link></li>
          <li><Link to="/Blog">Blog</Link></li>
          <li><Link to="/Contact">Contact</Link></li>
          <li><button className="logout-btn" onClick={handleLogout}>Cerrar sesión</button></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/blog/:id_post" element={<PostDetail />} />
        <Route path="/author/:id_author" element={<Author />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </>
  )
}
export default App