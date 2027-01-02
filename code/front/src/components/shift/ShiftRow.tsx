type ShiftRowProps = {
  employeeId: number | null;
};

function ShiftRow({ employeeId }: ShiftRowProps) {
  return (
    <div className="shift_row">
      <div className="shift_employee">
        {employeeId === null ? "未選択" : employeeId}
      </div>
    </div>
  );
}

export default ShiftRow;
