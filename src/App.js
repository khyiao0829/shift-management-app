import React, { useState, useEffect } from "react";
import Login from "./Login";
import ShiftForm from "./ShiftForm";
import ShiftList from "./ShiftList";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <p>로딩중...</p>;

  if (!user) {
    return <Login onLogin={() => console.log("로그인 성공!")} />;
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">시프트 관리 앱</h1>
      <ShiftForm />
      <ShiftList />
    </div>
  );
}

export default App;
