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

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const userResult = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);

  if (userResult.rows.length === 0) {
    return res.status(400).json({ message: "ユーザーが存在しません" });
  }

  const isMatch = await bcrypt.compare(password, userResult.rows[0].password);

  if (!isMatch) {
    return res.status(400).json({ message: "パスワードが間違っています" });
  }

  res.json({ message: "ログイン成功" });
});

app.post("/register", async (req, res) => {
  const { companyCode, name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const companyResult = await pool.query(
    "SELECT * FROM companies WHERE company_code = $1",
    [companyCode],
  );

  if (companyResult.rows.length === 0) {
    return res.status(400).json({ message: "企業コードが存在しません" });
  }

  await pool.query(
    "INSERT INTO users (company_id, name, email, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [companyResult.rows[0].id, name, email, hashedPassword, "user"],
  );

  res.json({ message: "登録データ受信成功" });
});

app.post("/company/register", async (req, res) => {
  const { companyName, telephone, name, email, password } = req.body;
  const companyCode = generateCompanyCode();
  const hashedPassword = await bcrypt.hash(password, 10);

  const companyResult = await pool.query(
    "INSERT INTO companies (company_code, company_name, telephone) VALUES ($1, $2, $3) RETURNING *",
    [companyCode, companyName, telephone],
  );

  const companyId = companyResult.rows[0].id;

  await pool.query(
    "INSERT INTO users (company_id, name, email, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [companyId, name, email, hashedPassword, "admin"],
  );

  res.json({ message: "企業登録成功", companyCode });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

function generateCompanyCode() {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    code += characters[randomIndex];
  }
  return code;
}
