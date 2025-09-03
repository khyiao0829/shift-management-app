import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onLogin(); // 로그인 성공 시 호출
    } catch (err) {
      setError(err.message);
    }
  };
  const handleSignUp = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log("회원가입 성공!", userCredential.user);
    // 가입 후 자동 로그인 되므로 onLogin 콜백 호출 가능
  } catch (error) {
    console.error("회원가입 실패:", error.message);
  }
};


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md w-80">
        <h1 className="text-2xl font-bold mb-4 text-center">로그인</h1>
        <input
          type="email"
          placeholder="Email"
          className="border p-2 mb-3 w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 mb-3 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-500 mb-3">{error}</p>}
        <button type="submit" className="bg-blue-500 text-white p-2 w-full rounded">로그인</button>
        <button
  type="button"
  className="text-blue-500 mt-2 underline"
  onClick={() => handleSignUp(email, password)}
>
  회원가입
</button>

      </form>
    </div>
  );
}

export default Login;
