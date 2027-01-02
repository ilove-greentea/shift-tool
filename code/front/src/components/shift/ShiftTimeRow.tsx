type ShiftTimeRowProps = {
  startTime: string | null;
  endTime: string | null;
};

function ShiftTimeRow({ startTime, endTime }: ShiftTimeRowProps) {
  return (
    <div className="shift_time_row">
      {startTime && endTime && (
        <div className="shift_time_bar">
          {startTime} - {endTime}
        </div>
      )}
    </div>
  );
}

export default ShiftTimeRow;
