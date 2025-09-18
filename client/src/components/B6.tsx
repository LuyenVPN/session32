import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function B6() {
  const toggle = useSelector((state:any) => {
    return state.toggleMode;
  });
  const dispatch = useDispatch();
  const handleChange = (e: any) => {
    const checked = e.target.checked;
    if (checked) {
      dispatch({ type: "Dark" });
    } else {
      dispatch({ type: "Light" });
    }
  };
  const style = {
    backgroundColor: toggle.mode ? "#222" : "#fff",
    color: toggle.mode ? "#fff" : "#222",
  };
  return (
    <div style={style}>
      <h1>Bai 6</h1>
      <input type="checkbox" name="" id="" onChange={handleChange} checked={toggle.mode}/>
      {toggle.mode ? "Toi" : "Sang"}
    </div>
  );
}
