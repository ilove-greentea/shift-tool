import { pool } from "./db";
import bcrypt from "bcrypt";
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.send("Shift API Running");
});
app.post("/register", async (req, res) => {
  const { companyCode, name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  await pool.query(
    "INSERT INTO users (companycode, username, email, password) VALUES ($1, $2, $3, $4) RETURNING *",
    [companyCode, name, email, hashedPassword],
  );

  res.json({ message: "登録データ受信成功" });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
