// src/components/ShiftList.jsx
import React, { useEffect, useState } from "react";
import { collection, onSnapshot, doc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";

function ShiftList() {
  const [shifts, setShifts] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "shifts"), (snapshot) => {
      const shiftData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setShifts(shiftData);
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "shifts", id));
  };

  return (
    <div>
      {shifts.map(shift => (
        <div key={shift.id} className="flex justify-between items-center bg-white p-3 mb-2 rounded shadow">
          <div>{shift.name} | {shift.date} | {shift.time}</div>
          <button onClick={() => handleDelete(shift.id)} className="bg-red-500 text-white px-2 py-1 rounded">삭제</button>
        </div>
      ))}
    </div>
  );
}

export default ShiftList;
