import "./UserRegisterPage.css";

import { useState } from "react";
import { Link } from "react-router-dom";

function UserRegisterPage() {
  const [companyCode, setCompanyCode] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registerState, setRegisterState] = useState("input");

  if (registerState === "input") {
    return (
      <div>
        <h1>Shift Tool</h1>
        <h3>新規登録</h3>
        <form>
          <p>企業コード</p>
          <input
            type="text"
            placeholder="企業コード"
            value={companyCode}
            onChange={(e) => setCompanyCode(e.target.value)}
          />
          <p>お名前</p>
          <input
            type="text"
            placeholder="名前"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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
              setRegisterState("confirm");
            }}
          >
            登録
          </button>
          <Link to="/CompanyRegister">企業の登録はこちらから</Link>
        </form>
      </div>
    );
  } else if (registerState === "confirm") {
    return (
      <div>
        <form>
          <h1>Shift Tool</h1>
          <h3>従業員情報</h3>
          <p>企業コード: {companyCode}</p>
          <p>お名前: {name}</p>
          <p>メールアドレス: {email}</p>
          <button
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              fetch("http://localhost:3000/register", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ companyCode, name, email, password }),
              })
                .then((res) => res.json())
                .then((data) => {
                  console.log(data);
                  setRegisterState("complete");
                });
            }}
          >
            登録
          </button>
        </form>
      </div>
    );
  } else if (registerState === "complete") {
    return (
      <div>
        <h1>Shift Tool</h1>
        <h3>従業員登録完了</h3>
        <form>
          <p>企業コード: {companyCode}</p>
          <p>お名前: {name}</p>
          <p>メールアドレス: {email}</p>
        </form>
        <Link to="/">
          <button>ログイン</button>
        </Link>
      </div>
    );
  }
}

export default UserRegisterPage;
