import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";

function ShiftForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !date || !time) return;

    try {
      await addDoc(collection(db, "shifts"), { name, date, time });
      setName("");
      setDate("");
      setTime("");
    } catch (error) {
      console.error("Error adding shift:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded shadow">
      <input className="border p-2 m-1" placeholder="이름" value={name} onChange={e => setName(e.target.value)} />
      <input className="border p-2 m-1" type="date" value={date} onChange={e => setDate(e.target.value)} />
      <input className="border p-2 m-1" placeholder="시간" value={time} onChange={e => setTime(e.target.value)} />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">추가</button>
    </form>
  );
}

export default ShiftForm;
