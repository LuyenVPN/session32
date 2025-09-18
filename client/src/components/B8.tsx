import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function B8() {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const users = useSelector(state => state.user); 


  const handleSubmit = (e) => {
    e.preventDefault();
      if (!email || !password) {
        alert("Khong duoc de trong");
        return;
      }else if(email === users.email && password === users.password) {
        setIsLogin(true)
        setEmail("")
        setPassword("")
      } else {
        alert("Sai thong tin dang nhap");
      }
  };

  return (
    <div>
        <form onSubmit={handleSubmit}>
          <h2>Dang nhap</h2>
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
            Dang nhap
          </button>
        </form>
        {isLogin?(
            <div>
                <h3>Sau khi dang nhap</h3>
                <p>Email: {users.email}</p>
                <p>Password: {users.password}</p>
            </div>
        ):""}
    </div>
  );
}
