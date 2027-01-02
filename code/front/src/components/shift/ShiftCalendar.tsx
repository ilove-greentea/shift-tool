import { useState } from "react";
import { getDaysInMonth, getDay } from "date-fns";
import "./ShiftCalendar.css";

type ShiftCalendarProps = {
  onDateClick: (date: string) => void;
};

function ShiftCalendar({ onDateClick }: ShiftCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const calendarInfo = getCalendarInfo(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
  );

  const days = Array.from(
    { length: calendarInfo.daysInMonth },
    (_, i) => i + 1,
  );
  const emptyFirstDays = Array.from(
    { length: calendarInfo.firstDayOfWeek },
    (_, i) => i,
  );
  const emptyLastDays = Array.from(
    {
      length:
        6 - ((calendarInfo.daysInMonth + calendarInfo.firstDayOfWeek - 1) % 7),
    },
    (_, i) => i,
  );

  const changeMonth = (amount: number) => {
    setCurrentMonth((prev) => {
      return new Date(prev.getFullYear(), prev.getMonth() + amount, 1);
    });
  };

  const handleDayClick = (day: number) => {
    const year = currentMonth.getFullYear();
    const month = String(currentMonth.getMonth() + 1).padStart(2, "0");
    const date = String(day).padStart(2, "0");

    onDateClick(`${year}-${month}-${date}`);
  };

  return (
    <section>
      <div className="calendar_header">
        <h2 className="calendar_title">
          {currentMonth.getFullYear()}年{currentMonth.getMonth() + 1}月
        </h2>
        <div className="calendar_buttons">
          <button className="calendar_back" onClick={() => changeMonth(-1)}>
            ＜
          </button>
          <button className="calendar_next" onClick={() => changeMonth(1)}>
            ＞
          </button>
        </div>
      </div>
      <div className="calendar">
        <div className="calendar_dayOfWeek">日</div>
        <div className="calendar_dayOfWeek">月</div>
        <div className="calendar_dayOfWeek">火</div>
        <div className="calendar_dayOfWeek">水</div>
        <div className="calendar_dayOfWeek">木</div>
        <div className="calendar_dayOfWeek">金</div>
        <div className="calendar_dayOfWeek">土</div>

        {emptyFirstDays.map((day) => (
          <div className="calendar_day empty" key={`empty-${day}`} />
        ))}
        {days.map((day) => (
          <button
            className="calendar_day"
            key={day}
            onClick={() => handleDayClick(day)}
          >
            {day}
          </button>
        ))}
        {emptyLastDays.map((day) => (
          <div className="calendar_day empty" key={`empty-${day}`} />
        ))}
      </div>
    </section>
  );
}

export default ShiftCalendar;

function getCalendarInfo(year: number, month: number) {
  const date = new Date(year, month - 1, 1);

  return {
    daysInMonth: getDaysInMonth(date),
    firstDayOfWeek: getDay(date),
  };
}
