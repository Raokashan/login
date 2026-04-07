"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Email validation
    if (!email.includes("@")) {
      setError("Enter valid email");
      return;
    }

    // Password numbers only validation
    if (!/^[0-9]+$/.test(password)) {
      setError("Password must be numbers only");
      return;
    }

    // Dummy authentication
    if (email === "test@gmail.com" && password === "1234") {
      document.cookie = "token=abc123; path=/";
      router.push("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-blue-400 shadow-lg rounded-2xl p-8 w-80 space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>

        {/* Email */}
        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border p-2 rounded-lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password (numbers only) */}
        <input
          type="text"
          placeholder="Enter Password (numbers only)"
          className="w-full border p-2 rounded-lg"
          value={password}
          onChange={(e) => {
            // sirf numbers allow
            const value = e.target.value;
            if (/^[0-9]*$/.test(value)) {
              setPassword(value);
            }
          }}
        />

        {/* Error Message */}
        {error && (
          <p className="text-red-500 text-sm text-center">{error}</p>
        )}

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Login
        </button>
      </form>
    </div>
  );
}