import { useState } from "react";

function CompanyRegisterPage() {
  const [companyName, setCompanyName] = useState("");
  const [telephone, setTelephone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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
              });
            console.log("送信完了");
          }}
        >
          登録
        </button>
      </form>
    </div>
  );
}

export default CompanyRegisterPage;
