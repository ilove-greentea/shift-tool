import "./LoginPage.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  return (
    <div>
      <form className="login-form">
        <h1>Shift Tool</h1>
        <div className="email">
          <h3>メールアドレス</h3>
          <input
            type="email"
            placeholder="メールアドレス"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="password">
          <h3>パスワード</h3>
          <input
            type="password"
            placeholder="パスワード"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <a href="#forgot-password">パスワードを忘れた場合はこちら</a>
          <Link to="/UserRegister">新規登録はこちら</Link>
        </div>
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
                if (data.token) {
                  localStorage.setItem("token", data.token);
                  if (data.role === "user") {
                    navigate("/Home-Employee");
                  } else if (data.role === "admin") {
                    navigate("/Home-Admin");
                  }
                } else {
                  alert("ログイン失敗");
                }
              });
          }}
        >
          ログイン
        </button>
      </form>
    </div>
  );
}

export default LoginPage;
