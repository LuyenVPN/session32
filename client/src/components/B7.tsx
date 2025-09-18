import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function B7() {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const users = useSelector(state => state.user); 


  const handleSubmit = (e) => {
    e.preventDefault();
      if (!email || !password) {
        alert("Khong duoc de trong");
        return;
      }
      dispatch({ type: "REGISTER", payload: { email, password } });
      setIsLogin(true);
  };

  return (
    <div>
      {isLogin ? (
        <form>
          <h2>Dang nhap</h2>
          <input
            type="email"
            placeholder="Email"
            value={users.email}
            required
          />
          <br />
          <input
            type="password"
            placeholder="Mat khau"
            value={users.password}
            required
          />
          <br />
          <button type="submit">
            Dang nhap
          </button>
        </form>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2>Dang ky tai khoan</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
           
          />
          <br />
          <input
            type="password"
            placeholder="Mat khau"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            
          />
          <br />
          <button type="submit">
            Dang ky
          </button>
        </form>
      )}
    </div>
  );
}
