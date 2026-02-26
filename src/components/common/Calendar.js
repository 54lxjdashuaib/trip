import React from "react";

function toDateValue(date) {
  if (!date) return "";
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return "";
  const year = value.getFullYear();
  const month = `${value.getMonth() + 1}`.padStart(2, "0");
  const day = `${value.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function Calendar({
  checkIn,
  checkOut,
  onChange,
  minDate,
}) {
  const checkInValue = toDateValue(checkIn);
  const checkOutValue = toDateValue(checkOut);
  const minValue = toDateValue(minDate || new Date());

  const handleChange = (nextCheckIn, nextCheckOut) => {
    onChange?.({
      checkIn: nextCheckIn,
      checkOut: nextCheckOut,
    });
  };

  return (
    <div className="calendar">
      <label className="calendar__field">
        <span className="calendar__label">入住日期</span>
        <input
          type="date"
          value={checkInValue}
          min={minValue}
          onChange={(event) => handleChange(event.target.value, checkOutValue)}
        />
      </label>
      <span className="calendar__divider">-</span>
      <label className="calendar__field">
        <span className="calendar__label">离店日期</span>
        <input
          type="date"
          value={checkOutValue}
          min={checkInValue || minValue}
          onChange={(event) => handleChange(checkInValue, event.target.value)}
        />
      </label>
    </div>
  );
}
