import { pool } from "./db";
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.send("Shift API Running");
});
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  await pool.query(
    "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *",
    [name, email, password],
  );

  res.json({ message: "登録データ受信成功" });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
