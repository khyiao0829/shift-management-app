import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "./firebase";
import { doc, setDoc } from "firebase/firestore";

function SignUp({ onSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [position, setPosition] = useState("スタッフ");
  const [error, setError] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("パスワードが一致しません");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      // Firestore에 저장
      await setDoc(doc(db, "users", userCredential.user.uid), {
        email,
        position,
      });
      onSignUp(); // 회원가입 후 로그인 화면으로 이동
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSignUp} className="bg-white p-6 rounded shadow-md w-80">
        <h1 className="text-2xl font-bold mb-4 text-center">회원가입</h1>

        {/* 이메일 입력 */}
        <label className="block mb-1 text-sm font-semibold">Email</label>
        <input
          type="email"
          placeholder="Email을 입력하세요"
          className="border p-2 mb-3 w-full rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* 패스워드 입력 */}
        <label className="block mb-1 text-sm font-semibold">Password</label>
        <input
          type="password"
          placeholder="Password"
          className="border p-2 mb-3 w-full rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* 패스워드 확인 */}
        <label className="block mb-1 text-sm font-semibold">Confirm Password</label>
        <input
          type="password"
          placeholder="Password 확인"
          className="border p-2 mb-3 w-full rounded"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {/* 포지션 드롭다운 */}
        <label className="block mb-1 text-sm font-semibold">Position</label>
        <select
          className="border p-2 mb-4 w-full rounded"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        >
          <option value="スタッフ">スタッフ</option>
          <option value="マネージャー">マネージャー</option>
        </select>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <button type="submit" className="bg-green-500 text-white p-2 w-full rounded">
          회원가입
        </button>
      </form>
    </div>
  );
}

export default SignUp;
