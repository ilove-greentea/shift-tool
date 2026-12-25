import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminHomePage.css";
import FeatureMenu from "../components/home/FeatureMenu";

const adminFeatures = [
  {
    label: "シフト作成",
    icon: "/img/1263.png",
    to: "/shift/create",
  },
  {
    label: "シフト提出",
    icon: "/img/ic043.png",
    to: "/shift/submit",
  },
  {
    label: "従業員一覧",
    icon: "/img/ic013.png",
    to: "/employees",
  },
  {
    label: "シフト一覧",
    icon: "/img/319.png",
    to: "/shifts",
  },
  {
    label: "各種設定",
    icon: "/img/ic007.png",
    to: "/settings",
  },
];

function AdminHomePage() {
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
      <header>
        <div className="title">
          <h2>Shift Tool</h2>
          <h3>管理者ホーム</h3>
        </div>
        <div className="logout">
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/");
            }}
          >
            ログアウト
          </button>
        </div>
      </header>
      <div className="body">
        <section className="main">
          <section className="features">
            <p>機能一覧</p>
            <FeatureMenu features={adminFeatures} />
          </section>
          <section className="tasks">
            <p>タスク一覧</p>
          </section>
        </section>
        <section className="news">
          <p>最新の通知</p>
        </section>
      </div>
    </div>
  );
}

export default AdminHomePage;
