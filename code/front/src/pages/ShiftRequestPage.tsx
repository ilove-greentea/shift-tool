import { useNavigate } from "react-router-dom";
import { useState } from "react";

import "./ShiftRequestPage.css";
import ShiftCalendar from "../components/shift/ShiftCalendar";

function ShiftRequestPage() {
  const navigate = useNavigate();

  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  return (
    <div>
      <header>
        <div className="title">
          <h2>Shift Tool</h2>
          <h3>管理者シフト提出ページ</h3>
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
        <div className="calendar_area">
          <p className="calendar_title">カレンダー</p>
          <div className="calendar_info">
            <p className="calendar_info_text">希望日を選択してください</p>
            <div className="calendar_icon_info">
              <img src="/img/ic005.png" className="calendar_info_img" />
              <p className="calendar_info_text">提出済</p>
              <img src="/img/ic018.png" className="calendar_info_img" />
              <p className="calendar_info_text">編集中</p>
            </div>
          </div>
          <ShiftCalendar
            onDateClick={(date) => {
              setSelectedDate(date);
            }}
          />
        </div>
        <div className="info_area">
          <div className="condition">
            <p className="condition_title">提出状況</p>
          </div>
          <div className="button_area">
            <button className="submit_button">提出する</button>
          </div>
        </div>
      </div>
      {selectedDate && (
        <div className="schedule_modal">
          <p>スケジュール設定</p>

          <table className="schedule_table">
            <thead>
              <tr>
                <th>選択日</th>
                <td>{selectedDate}</td>
              </tr>
              <tr>
                <th>勤怠</th>
                <td className="schedule_buttons">
                  <div className="label_buttons">
                    <button className="label_button">早番</button>
                    <button className="label_button">昼勤</button>
                    <button className="label_button">夜勤</button>
                    <button className="label_button">休み</button>
                  </div>
                  <div className="add_buttons">
                    <button className="add_button">+追加</button>
                  </div>
                </td>
              </tr>
              <tr>
                <th>時間</th>
                <td>
                  <input type="time" />
                  ～
                  <input type="time" />
                </td>
              </tr>
            </thead>
          </table>

          <button onClick={() => setSelectedDate(null)}>閉じる</button>
        </div>
      )}
    </div>
  );
}

export default ShiftRequestPage;
