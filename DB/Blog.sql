CREATE TABLE author (
    id_author INT NOT NULL PRIMARY KEY,
    name VARCHAR(255),
    lastname VARCHAR(255),
    date_of_birth DATE,
    email VARCHAR(255),
    phone_number VARCHAR(20)
);

CREATE TABLE post (
    id_post INT NOT NULL PRIMARY KEY,
    title VARCHAR(255),
    date DATE,
    image VARCHAR(255),
    text TEXT,
    id_author INT,
    CONSTRAINT fk_author
        FOREIGN KEY (id_author)
        REFERENCES author(id_author)
);

INSERT INTO author (id_author, name, lastname, date_of_birth, email, phone_number) VALUES
(1, 'Jose', 'Galindo', '2004-12-16', 'a01276079@tec.mx', '771-396-5053'),
(2, 'Maria', 'Galindo', '2010-04-04', 'maria@blog.com', '123-456-7890');

ALTER TABLE author
    ADD COLUMN username VARCHAR(50),
    ADD COLUMN password VARCHAR(255);

UPDATE author
SET username = 'jose',
    password = 'jose123'
WHERE id_author = 1;

UPDATE author
SET username = 'maria',
    password = 'maria123'
WHERE id_author = 2;

INSERT INTO post (id_post, title, date, image, text, id_author) VALUES
(1, 'Star Wars', '2026-03-04', './src/assets/starwars.jpg', 'Pelicula de ciencia ficción', 1),
(2, 'Gladiator', '2026-02-10', './src/assets/gladiator.png', 'Pelicula de accion', 2),
(3, 'Cinema Paradiso', '2026-02-15', './src/assets/cinemaparadiso.jpg', 'Pelicula de drama', 1),
(4, 'The Godfather', '2026-03-01', './src/assets/godfather.jpg', 'Pelicula de crimen', 2),
(5, 'The Shawshank Redemption', '2026-02-20', './src/assets/shawshank.jpg', 'Pelicula de drama', 1),
(6, 'The dark knight', '2026-03-03', './src/assets/darkknight.jpg', 'Pelicula de accion', 2),
(7, 'Pirates of the Caribbean', '2026-02-25', './src/assets/pirates.jpg', 'Pelicula de aventura', 1),
(8, 'Cars', '2026-02-25', './src/assets/cars.jpg', 'Pelicula de fantasia', 2),
(9, 'Indiana Jones', '2026-02-28', './src/assets/indiana Jones.jpg', 'Pelicula de aventura', 1),
(10, 'Forrest Gump', '2026-03-02', './src/assets/forrestgump.jpg', 'Pelicula de drama', 2);

CREATE TABLE "session" (
"sid" varchar NOT NULL COLLATE "default"
,
"sess" json NOT NULL,
"expire" timestamp(6) NOT NULL
)
WITH (OIDS=FALSE);
ALTER TABLE "session" ADD CONSTRAINT "session
_pkey" PRIMARY KEY ("sid") NOT DEFERRABLE INITIALLY
IMMEDIATE;
CREATE INDEX "IDX
_session
_
expire" ON "session" ("expire");

