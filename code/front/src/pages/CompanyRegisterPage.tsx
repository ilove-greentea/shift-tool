import { useState } from "react";
import { Link } from "react-router-dom";

function CompanyRegisterPage() {
  const [companyName, setCompanyName] = useState("");
  const [telephone, setTelephone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [registerState, setRegisterState] = useState("input");
  const [issuedCompanyCode, setIssuedCompanyCode] = useState("");

  if (registerState === "input") {
    return (
      <div>
        <h1>Shift Tool</h1>
        <h3>企業登録</h3>
        <form>
          <h4>企業情報</h4>
          <p>企業名</p>
          <input
            type="text"
            placeholder="企業名"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <p>電話番号</p>
          <input
            type="text"
            placeholder="電話番号"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
          />
        </form>
        <form>
          <h4>管理者情報</h4>
          <p>お名前</p>
          <input
            type="text"
            placeholder="お名前"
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
            確認
          </button>
        </form>
      </div>
    );
  } else if (registerState === "confirm") {
    return (
      <div>
        <form>
          <h1>Shift Tool</h1>
          <h3>企業登録</h3>
          <p>企業名: {companyName}</p>
          <p>電話番号: {telephone}</p>
          <h3>管理者情報</h3>
          <p>お名前: {name}</p>
          <p>メールアドレス: {email}</p>
          <button
            type="submit"
            onClick={(e) => {
              e.preventDefault();
              fetch("http://localhost:3000/company/register", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  companyName,
                  telephone,
                  name,
                  email,
                  password,
                }),
              })
                .then((res) => res.json())
                .then((data) => {
                  console.log(data);
                  setIssuedCompanyCode(data.companyCode);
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
        <h3>企業登録完了</h3>
        <form>
          <p>企業名: {companyName}</p>
          <p>電話番号: {telephone}</p>
          <p>企業コード: {issuedCompanyCode}</p>
        </form>
        <Link to="/">
          <button>ログイン</button>
        </Link>
      </div>
    );
  }
}

export default CompanyRegisterPage;
