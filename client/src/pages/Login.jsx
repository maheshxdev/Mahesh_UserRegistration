import React, { useContext, useState } from "react";
import Navbar from "../Components/Navbar";
import { UserContext } from "../Components/Context";

const Login = () => {
  const { setUser } = useContext(UserContext);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form),
        credentials: "include"
      });

      const data = await res.json();

      console.log(data);

      if (data.success) {
        setUser(data.user);
        alert("Login Successful ✅");
      } else {
        alert(data.failed || data.error);
      }

    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  return (
    <>
      <Navbar />

      <form onSubmit={handleLogin}>
        Email :
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
        />
        <br />

        Password :
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
        />
        <br />

        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default Login;