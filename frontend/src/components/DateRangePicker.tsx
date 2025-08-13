import React from "react";

interface Props {
  fromDate: string;
  toDate: string;
  onChange: (from: string, to: string) => void;
}

export const DateRangePicker: React.FC<Props> = ({
  fromDate,
  toDate,
  onChange,
}) => {
  return (
    <>
      <input
        type="date"
        value={fromDate}
        onChange={(e) => onChange(e.target.value, toDate)}
      />
      <input
        type="date"
        value={toDate}
        onChange={(e) => onChange(fromDate, e.target.value)}
      />
    </>
  );
};
