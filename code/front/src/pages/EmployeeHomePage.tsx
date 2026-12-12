import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeHomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    } else {
      fetch("http://localhost:3000/auth/verify", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          if (!data.valid) {
            localStorage.removeItem("token");
            navigate("/");
          }
        });
    }
  }, []);

  return (
    <div>
      <h1>Shift Tool</h1>
      <h2>従業員ホーム</h2>
    </div>
  );
}

export default EmployeeHomePage;
