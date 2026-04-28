const express = require("express");
const cors = require("cors");
const app = express();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);

require("dotenv").config();

const pgp = require("pg-promise")();
const PORT = Number(process.env.PORT) || 8000;
const DB_HOST = process.env.DB_HOST || "localhost";
const DB_PORT = Number(process.env.DB_PORT) || 5433;
const DB_NAME = process.env.DB_NAME || "blog";
const DB_USER = process.env.DB_USER || "postgres";
const DB_PASSWORD = process.env.DB_PASSWORD || "";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";
const SESSION_SECRET = process.env.SESSION_SECRET || "hola";
const SESSION_MAX_AGE = Number(process.env.SESSION_MAX_AGE_MS) || 10 * 60 * 1000;

const cn = {
  host: DB_HOST,
  port: DB_PORT,
  database: DB_NAME,
  user: DB_USER,
  password: DB_PASSWORD,
  allowExitOnIdle: true,
};
const db = pgp(cn);

app.use(cors({origin: CLIENT_ORIGIN, credentials: true}));
app.use(session({
  store: new pgSession({
    pgPromise: db,
  }),
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {maxAge: SESSION_MAX_AGE, secure: false},
}));

app.get("/hello", (req, res) => {
  res.json({ message: "Hola jp" });
});
app.listen(PORT, () => {
  console.log(`Servidor corriendose en el puerto ${PORT}`);
});

const authenticateSession = (req, res, next) => {
  if (req.session.id_author) {
    next();
  } else {
    res.status(401).json({ error: "No autorizado" });
  }
};

app.get("/posts", (req, res) => {
  db.any("SELECT * FROM post")
    .then((data) => res.json(data))
    .catch((error) => {
      console.log("ERROR:", error);
      res.status(500).json({ error: "No se pudieron obtener los posts" });
    });
});

app.get("/posts/:id_post", (req, res) => {
  db.one(
    `SELECT post.*, author.name AS author_name, author.lastname AS author_lastname
FROM post
JOIN author ON post.id_author = author.id_author
WHERE post.id_post=$1`,
    [req.params.id_post],
  )
    .then((data) => res.json(data))
    .catch((error) => {
      console.log("ERROR:", error);
      res.status(404).json({ error: "Post no encontrado" });
    });
});

app.get("/authors/:id_author", authenticateSession, (req, res) => {
  db.one("SELECT * FROM author WHERE id_author=$1", [req.params.id_author])
    .then((data) => res.json(data))
    .catch((error) => {
      console.log("ERROR:", error);
      res.status(404).json({ error: "Autor no encontrado" });
    });
});

// definición de la carpeta donde se guardarán las imágenes a subir y el nombre que se les asignará
const uploadsDir = path.resolve(__dirname, "../client/src/assets/uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
// creación del multer con los datos definidos en storage
const upload = multer({ storage: storage });

app.post("/posts/new", upload.single("img"), function (req, res) {
  const { title, date, text } = req.body;
  const uploadedFileName = req.file?.filename || req.file?.originalname || null;
  const image = uploadedFileName
    ? `./src/assets/uploads/${uploadedFileName}`
    : null;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "El titulo es obligatorio" });
  }

  db.none(
    `INSERT INTO post (id_post, title, date, image, text, id_author)
 VALUES ((SELECT COALESCE(MAX(id_post), 0) + 1 FROM post), $1, $2, $3, $4, $5)`,
    [title, date || null, image, text || null, 1],
  )
    .then(() =>
      res.send({
        message: "Post agregado correctamente",
      }),
    )
    .catch((error) => {
      console.log("ERROR:", error);
      res.status(500).json({ error: "No se pudo crear el post" });
    });
});

app.post("/login", upload.none(), (req, res) => {
  const { username, password } = req.body;

  db.oneOrNone("SELECT * FROM author WHERE username=$1", [username])
    .then((data) => {
      if (!data != null) {
        if (data.password === password) {
          req.session.id_author = data.id_author;
          req.session.save(function(err){
            if (err) return next(err);
          })
          res.send(req.session);
        }else{
          res.status(401).json({ error: "Invalid email/password" });
        }
      } else {
        res.status(401).send('Invalid credentials');
      }
    })
    .catch((error) => console.log("ERROR:", error));
});

app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: "No se pudo cerrar sesión" });
    }
    res.send({ message: "Sesión cerrada correctamente" });
  });
});

app.get('/session-info', (req, res) => {
  res.json(req.session);
});