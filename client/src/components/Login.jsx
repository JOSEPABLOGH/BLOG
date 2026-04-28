import { useState } from "react";
import { useNavigate } from "react-router";
import "./Login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = () => {
    const formInfo = new FormData();
    formInfo.append("username", username);
    formInfo.append("password", password);

    fetch("http://localhost:8000/login", {
      method: "POST",
      credentials: 'include',
      body: formInfo,
    })
    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        navigate('/author/' + data.id_author);
    })
    .catch((error) => {console.log(error);})
  }

  return(
    <div className="login-page">
      <div className="login-card">
        <h1>Login</h1>
        <label>Usuario:</label>
        <input type="text" value={username} onChange={handleUsernameChange} />
        <label>Contraseña:</label>
        <input type="password" value={password} onChange={handlePasswordChange} />
        <button onClick={handleSubmit}>Entrar</button>
      </div>
    </div>
  );
}