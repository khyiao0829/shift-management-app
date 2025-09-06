import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import dayjs from "dayjs";

function AdminView() {
  const [shifts, setShifts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const monthKey = dayjs().format("YYYY-MM"); // 이번 달
      const snapshot = await getDocs(collection(db, "shifts", monthKey, "submissions"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setShifts(data);
    };

    fetchData();
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-4">관리자 시프트 확인</h2>
      {shifts.length === 0 ? (
        <p>아직 제출된 시프트가 없습니다.</p>
      ) : (
        <ul className="space-y-2">
          {shifts.map((shift) => (
            <li key={shift.id} className="border p-3 rounded-lg">
              <p><strong>이름:</strong> {shift.name}</p>
              <p><strong>분기:</strong> {shift.quarter}분기</p>
              <p>
                <strong>기간:</strong> {shift.startDate} ~ {shift.endDate}
              </p>
              <p className="text-sm text-gray-500">
                제출일: {dayjs(shift.submittedAt).format("YYYY-MM-DD HH:mm")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminView;
