import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function B4() {
  const result = useSelector((data: any) => {
    return data.randomNumbers;
  });
  const dispatch = useDispatch();
  const handleGenerate = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    dispatch({ type: "RANDOM", payload: random });
  };

  return (
    <div>
      <h1>Bai 4</h1>
      <h3>[{result.join(" , ")}]</h3>
      <button onClick={handleGenerate}>Generate Random Number</button>
    </div>
  );
}
