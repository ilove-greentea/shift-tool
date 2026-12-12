import { pool } from "./db";
import bcrypt from "bcrypt";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.send("Shift API Running");
});

/* ユーザーの登録処理 */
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

/* 企業の登録処理 */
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

/* ユーザーのログイン処理 */
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const userResult = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);

  /*const loginErrorMessage = "メールアドレスまたはパスワードが違います";リリース時に実装*/

  if (userResult.rows.length === 0) {
    return res.status(400).json({ message: "ユーザーが存在しません" });
    /*return res.status(400).json({ message: loginErrorMessage });リリース時に実装*/
  }

  const isMatch = await bcrypt.compare(password, userResult.rows[0].password);

  if (!isMatch) {
    return res.status(400).json({ message: "パスワードが間違っています" });
    /*return res.status(400).json({ message: loginErrorMessage });リリース時に実装*/
  }

  const role = userResult.rows[0].role;

  const token = jwt.sign(
    {
      userId: userResult.rows[0].id,
      companyId: userResult.rows[0].company_id,
      role: role,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "1d" },
  );

  res.json({ message: "ログイン成功", token, role });
});

/* トークンの検証処理 */
app.get("/auth/verify", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ valid: false });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ valid: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    res.json({ valid: true, decoded });
  } catch (error) {
    res.status(401).json({ valid: false });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

/* 企業コードを生成する関数 */
function generateCompanyCode() {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    code += characters[randomIndex];
  }
  return code;
}
