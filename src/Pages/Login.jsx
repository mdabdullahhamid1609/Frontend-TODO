import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Link } from "react-router"; // ✅ FIXED — should be from react-router-dom

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const result = await response.json();

      if (result.status !== "success") {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log("✅ Login successful:", result ,result.token);
      localStorage.setItem("token", result.token);
      navigate("/home");
    } catch (error) {
      console.error("❌ Login failed:", error);
      alert("Invalid credentials!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-900- from-blue-900 via-gray-900 to-black text-white p-6">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-xl w-full max-w-md text-center">
        <h2 className="text-3xl font-semibold mb-6 text-blue-300">Login</h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 mb-4 bg-gray-800 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full p-3 mb-6 bg-gray-800 text-white rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-semibold transition duration-300"
        >
          Submit
        </button>

        <p className="mt-6 text-gray-300">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-400 font-semibold hover:underline hover:text-blue-300 transition"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
