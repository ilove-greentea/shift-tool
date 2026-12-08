import "./LoginPage.css";

import { useState } from "react";
import { Link } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div>
      <h1>Shift Tool</h1>
      <h3>ログイン</h3>
      <form>
        <p>メールアドレス</p>
        <input
          type="email"
          placeholder="メールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <p>パスワード</p>
        <input
          type="password"
          placeholder="パスワード"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          onClick={(e) => {
            e.preventDefault();
            fetch("http://localhost:3000/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ email, password }),
            })
              .then((res) => res.json())
              .then((data) => {
                console.log(data);
                if (data.message === "ログイン成功") {
                  alert("ログイン成功");
                } else {
                  alert("ログイン失敗");
                }
              });
          }}
        >
          ログイン
        </button>
        <a href="#forgot-password">パスワードを忘れた場合はこちら</a>
        <Link to="/UserRegister">新規登録はこちら</Link>
      </form>
    </div>
  );
}

export default LoginPage;
