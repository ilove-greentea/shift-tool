import { useState } from "react";

function CompanyRegisterPage() {
  const [companyCode, setCompanyCode] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [representativeName, setRepresentativeName] = useState("");
  const [telephone, setTelephone] = useState("");
  return (
    <div>
      <h1>Shift Tool</h1>
      <h3>企業登録</h3>
      <form>
        <p>企業コード</p>
        <input
          type="text"
          placeholder="企業コード"
          value={companyCode}
          onChange={(e) => setCompanyCode(e.target.value)}
        />
        <p>企業名</p>
        <input
          type="text"
          placeholder="企業名"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
        <p>代表者名</p>
        <input
          type="text"
          placeholder="代表者名"
          value={representativeName}
          onChange={(e) => setRepresentativeName(e.target.value)}
        />
        <p>電話番号</p>
        <input
          type="text"
          placeholder="電話番号"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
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
                companyCode,
                companyName,
                representativeName,
                telephone,
              }),
            })
              .then((res) => res.json())
              .then((data) => {
                console.log(data);
              });
          }}
        >
          登録
        </button>
      </form>
    </div>
  );
}

export default CompanyRegisterPage;
