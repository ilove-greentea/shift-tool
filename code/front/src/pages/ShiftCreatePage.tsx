import ShiftCakendar from "../components/shift/ShiftCalendar";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./ShiftCreatePage.css";

function shiftCreatePage() {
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
          <h3>管理者シフト作成ページ</h3>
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
          <section className="calendar_area">
            <p className="calendar_title">カレンダー</p>
            <div className="calendar_info">
              <p className="calendar_info_text">作成日を選択してください</p>
              <div className="calendar_icon_info">
                <img src="/img/ic005.png" className="calendar_info_img" />
                <p className="calendar_info_text">作成済</p>
                <img src="/img/ic018.png" className="calendar_info_img" />
                <p className="calendar_info_text">編集中</p>
              </div>
            </div>
            <ShiftCakendar
              onDateClick={(date) => {
                navigate(`/shift/create/${date}`);
              }}
            />
          </section>
        </section>
      </div>
    </div>
  );
}

export default shiftCreatePage;
