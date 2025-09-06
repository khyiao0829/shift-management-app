import React, { useState, useEffect } from "react";
import Login from "./Login";
import SignUp from "./SignUp";
import { auth } from "./firebase";
import CalendarView from "./CalendarView";
import ShiftForm from "./ShiftForm"; // 시프트 전송 페이지
import { onAuthStateChanged } from "firebase/auth";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  const [user, setUser] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  // 로그인 안 된 상태
  if (!user) {
    return showSignUp ? (
      <SignUp onSignUp={() => setShowSignUp(false)} />
    ) : (
      <Login
        onLogin={() => console.log("로그인 성공!")}
        onSignUpClick={() => setShowSignUp(true)}
      />
    );
  }

  // 로그인 된 상태
  return (
    <Router>
      <div className="p-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">시프트 관리 앱</h1>
        {/* 메뉴 버튼 */}
        <nav className="flex gap-4 mb-6">
          <Link to="/" className="px-4 py-2 bg-gray-200 rounded-lg">
            캘린더
          </Link>
          <Link to="/shift" className="px-4 py-2 bg-blue-500 text-white rounded-lg">
            시프트 보내기
          </Link>
        </nav>

        {/* 라우터로 페이지 전환 */}
        <Routes>
          <Route path="/" element={<CalendarView />} />
          <Route path="/shift" element={<ShiftForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
