import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useState } from "react";

import "./ShiftEditPage.css";
import ShiftRow from "../components/shift/ShiftRow";
import ShiftTimeRow from "../components/shift/ShiftTimeRow";

function ShiftEditPage() {
  const navigate = useNavigate();
  const { date } = useParams();
  const hours = Array.from({ length: 24 }, (_, i) => i); // 0から23までの時間を生成
  const [rows, setRows] = useState([
    { id: 1, employeeId: null, startTime: null, endTime: null },
    { id: 2, employeeId: null, startTime: null, endTime: null },
  ]);
  const addRow = () => {
    setRows((prev) => [
      ...prev,
      {
        id: Math.max(0, ...prev.map((row) => row.id)) + 1,
        employeeId: null,
        startTime: null,
        endTime: null,
      },
    ]);
  };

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
        <div className="timetable">
          <div className="timetable_info">
            <p className="timetable_title">タイムテーブル</p>
            <p className="timetable_date">選択日：{date}</p>
          </div>
          <div className="table">
            <div className="table_title">
              <div className="table_header_title">時間</div>
              <div className="timetable_rows">
                {rows.map((row) => (
                  <ShiftRow key={row.id} employeeId={row.employeeId} />
                ))}
              </div>
            </div>
            <div className="table_items">
              <div className="timetable_scroll">
                <div className="timetable_hours">
                  {hours.map((hour) => (
                    <div className="timetable_hour" key={hour}>
                      {hour}
                    </div>
                  ))}
                  <div className="timetable_hour empty" />
                </div>
                {rows.map((row) => (
                  <ShiftTimeRow
                    key={row.id}
                    startTime={row.startTime}
                    endTime={row.endTime}
                  />
                ))}
              </div>
            </div>
          </div>
          <button className="add_row_button" onClick={addRow}>
            行を追加
          </button>
        </div>
        <div className="sub">
          <div className="employee_list">
            <p className="employee_list_title">従業員一覧</p>
            <div className="employee_list_items"></div>
          </div>
          <div className="button_group">
            <button>保存</button>
            <button
              onClick={() => {
                navigate("/shift/create");
              }}
            >
              日付選択に戻る
            </button>
            <button
              onClick={() => {
                navigate("/Home-Admin");
              }}
            >
              ホームに戻る
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShiftEditPage;
