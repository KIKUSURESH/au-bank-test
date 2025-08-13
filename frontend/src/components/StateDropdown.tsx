import React, { useEffect, useState } from "react";
import axios from "axios";

export const StateDropdown: React.FC<{ onChange: (state: string) => void }> = ({
  onChange,
}) => {
  const [states, setStates] = useState<string[]>([]);
  type StatesApiResponse = {
    status: boolean;
    result: string[];
  };

  const getStates = async () => {
    try {
      const apiResponse = await axios.get<StatesApiResponse>(
        "http://localhost:3001/api/states"
      );
      if (apiResponse.data.status) {
        setStates(apiResponse.data.result);
        onChange(apiResponse.data.result[0]);
      }
    } catch (error) {
      console.error("Error fetching states", error);
    }
  };

  useEffect(() => {
    getStates();
  }, []);

  return (
    <select onChange={(e) => onChange(e.target.value)}>
      {states.map((state, idx) => (
        <option key={idx} value={state}>
          {state}
        </option>
      ))}
    </select>
  );
};
