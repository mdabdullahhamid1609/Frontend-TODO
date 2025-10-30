import React, { useState } from "react";
import { useNavigate } from "react-router";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Signup failed");
      }

      console.log("✅ Signup successful:", result);
      alert("Account created successfully! Please login.");
      navigate("/login"); // redirect to login page
    } catch (error) {
      console.error("❌ Signup failed:", error);
      alert("Signup failed. Try again!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Signup</h2>
      <input
        type="text"
        placeholder="Enter your name"
        className="border-2 bg-gray-300"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br /> <br />
      <input
        type="email"
        placeholder="Enter your email"
        className="border-2 bg-gray-300"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /> <br />
      <input
        type="password"
        placeholder="Enter your password"
        className="border-2 bg-gray-300"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /> <br />
      <button
        onClick={handleSignup}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Signup
      </button> <br /> <br />
      

    </div>
  );
};

export default Signup;
