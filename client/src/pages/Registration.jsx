import React, { useState } from "react";
import Navbar from "../Components/Navbar";

const Registration = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      console.log(data);

      if (data.success) {
        alert("Registration Successful ✅");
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

      <form onSubmit={handleRegister}>
        Name :
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
        />
        <br />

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

        <button type="submit">Register</button>
      </form>
    </>
  );
};

export default Registration;
