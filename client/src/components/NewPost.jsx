import { useState } from "react";
import "./NewPost.css";

export default function NewPost({ onCreated }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [text, setText] = useState("");
  const [img, setImg] = useState(null);

  function handleFile(e) {
    if (!e.target.files || !e.target.files[0]) {
      setImg(null);
      return;
    }

    const fileInfo = {
      file: e.target.files[0],
      filename: e.target.files[0].name,
    };
    setImg(fileInfo);
  }

  async function handleSubmit() {
    if (!title.trim()) {
      return;
    }

    const formInfo = new FormData();
    formInfo.append("title", title);
    formInfo.append("date", date);
    formInfo.append("text", text);
    if (img) formInfo.append("img", img.file, img.filename);

    try {
      const res = await fetch("http://localhost:8000/posts/new", {
        method: "POST",
        body: formInfo,
      });

      if (!res.ok) {
        throw new Error("No se pudo crear el post");
      }

      setTitle("");
      setDate("");
      setText("");
      setImg(null);
      if (onCreated) onCreated();
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="new-post-container">
      <h2>Nuevo Post</h2>
      <div className="new-post-form">
        <div className="form-row">
          <label>Título:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Fecha:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label>Imagen:</label>
          <input type="file" onChange={handleFile} />
        </div>
        <div className="form-row">
          <label>Texto:</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
          />
        </div>
        <div className="form-submit">
          <button onClick={handleSubmit}>Crear Post</button>
        </div>
      </div>
    </div>
  );
}
