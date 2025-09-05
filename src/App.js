import React, { useState, useEffect } from "react";
import Login from "./Login";
import SignUp from "./SignUp";
import { auth } from "./firebase";
import CalendarView from "./CalendarView";
import { onAuthStateChanged } from "firebase/auth";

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
      <Login onLogin={() => console.log("로그인 성공!")} onSignUpClick={() => setShowSignUp(true)} />
    );
  }

  // 로그인 된 상태
  return <div className="p-6 max-w-2xl mx-auto">시프트 관리 앱 화면
  <CalendarView /></div>;
}

export default App;
