import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-animate-peach">
      <div className="w-[90%] max-w-md p-10 rounded-2xl shadow-xl bg-white/40 border border-orange-200 backdrop-blur-md">
        <h1 className="text-3xl font-bold text-orange-600 text-center mb-6">
          Welcome Back
        </h1>

        <form onSubmit={submitHandler} className="flex flex-col gap-4">
          {/* Email input */}
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="outline-none bg-white/60 border border-orange-300 text-orange-800 font-medium text-lg py-3 px-6 rounded-full placeholder:text-orange-400 focus:ring-2 focus:ring-orange-400 transition-all"
            type="email"
            placeholder="Enter your email"
          />

          {/* Password input */}
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="outline-none bg-white/60 border border-orange-300 text-orange-800 font-medium text-lg py-3 px-6 rounded-full placeholder:text-orange-400 focus:ring-2 focus:ring-orange-400 transition-all"
            type="password"
            placeholder="Enter your password"
          />

          {/* Submit button */}
          <button
            type="submit"
            className="mt-5 text-white font-semibold text-lg py-3 px-6 w-full rounded-full bg-gradient-to-r from-orange-400 to-pink-400 hover:from-orange-500 hover:to-pink-500 hover:scale-105 shadow-md hover:shadow-lg transition-all duration-300"
          >
            Log in
          </button>
        </form>

        
      </div>
    </div>
  );
};

export default Login;


