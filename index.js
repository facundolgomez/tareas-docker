import express from "express";
import pg from "pg";

const app = express();
const port = process.env.PORT ?? 3000;
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });

app.use(express.json());

await db.query(
  "CREATE TABLE IF NOT EXISTS tareas (id SERIAL PRIMARY KEY, titulo TEXT NOT NULL)",
);

app.get("/", (req, res) => {
  res.json({ mensaje: "Hola desde Docker" });
});

app.get("/tareas", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM tareas ORDER BY id");
  res.json(rows);
});

app.post("/tareas", async (req, res) => {
  const { rows } = await db.query(
    "INSERT INTO tareas (titulo) VALUES ($1) RETURNING *",
    [req.body.titulo],
  );
  res.status(201).json(rows[0]);
});

app.listen(port, () => {
  console.log(`Escuchando en ${port}`);
});
