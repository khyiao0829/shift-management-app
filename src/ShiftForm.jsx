import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import dayjs from "dayjs";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "./firebase";

// 모달: 시간대 / 휴일 / F 선택
function TimeModal({ date, onSelect, onClose }) {
  const options = ["F", "휴일", "9-12", "12-15", "15-18", "18-21"];
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-4 rounded-lg w-64">
        <h3 className="text-lg font-bold mb-2">{date} 시프트 선택</h3>
        <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
          {options.map(opt => (
            <button
              key={opt}
              className="p-2 border rounded hover:bg-blue-100"
              onClick={() => onSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
        <button className="mt-4 w-full py-2 bg-gray-300 rounded" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}

function ShiftForm() {
  const [shiftData, setShiftData] = useState({});
  const [modalDate, setModalDate] = useState(null);

  const user = auth.currentUser;
  const today = dayjs();
  const year = today.year();
  const month = today.month();

  // 1분기: 1일~15일
  const quarterStart = dayjs(new Date(year, month, 1));
  const quarterEnd = dayjs(new Date(year, month, 15));

  // 날짜 클릭 처리
  const handleDateClick = (arg) => {
    const clicked = dayjs(arg.date);
    if (clicked.isBefore(quarterStart) || clicked.isAfter(quarterEnd)) {
      alert("해당 날짜는 이번 분기 시프트 제출 범위가 아닙니다.");
      return;
    }
    setModalDate(arg.dateStr);
  };

  // 모달에서 시간대 선택
  const handleSelectTime = (date, time) => {
    setShiftData(prev => ({ ...prev, [date]: time }));
    setModalDate(null);
  };

  // 제출
  const handleSubmit = async () => {
    if (!user) return alert("로그인이 필요합니다.");
    if (Object.keys(shiftData).length === 0) return alert("선택된 시프트가 없습니다.");

    const monthKey = today.format("YYYY-MM");
    const docRef = doc(db, "shifts", monthKey, "submissions", user.uid);

    await setDoc(docRef, {
      name: user.displayName || user.email,
      quarterStart: quarterStart.format("YYYY-MM-DD"),
      quarterEnd: quarterEnd.format("YYYY-MM-DD"),
      shifts: shiftData,
      submittedAt: new Date().toISOString(),
    });

    alert("✅ 시프트 제출 완료!");
    setShiftData({});
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">다음 분기 시프트 제출</h2>
      <p className="mb-4">
        제출 가능 기간: <strong>{quarterStart.format("YYYY-MM-DD")} ~ {quarterEnd.format("YYYY-MM-DD")}</strong>
      </p>

      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        dateClick={handleDateClick}
        height="auto"
        headerToolbar={{
          left: "",      // 좌측 버튼 제거
          center: "title", // 가운데에 월 제목만 표시
          right: "",     // 우측 버튼 제거
        }}
        dayHeaderClassNames={(arg) => {
          if (arg.date.getDay() === 0) return "text-red-500 font-bold";
          if (arg.date.getDay() === 6) return "text-blue-500 font-bold";
          return "";
        }}
        dayCellClassNames={(arg) => {
          const date = dayjs(arg.date);
          if (date.isAfter(quarterStart.subtract(1, "day")) && date.isBefore(quarterEnd.add(1, "day"))) {
            return "bg-yellow-100"; // 제출 가능 날짜 강조
          }
          return "";
        }}
        events={Object.entries(shiftData).map(([date, time]) => ({
          title: time,
          date,
          backgroundColor: "blue", // 제출한 시프트 색상
          textColor: "black",
        }))}
      />

      <button
        className="mt-4 w-full py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={handleSubmit}
      >
        제출하기
      </button>

      {modalDate && (
        <TimeModal
          date={modalDate}
          onSelect={(time) => handleSelectTime(modalDate, time)}
          onClose={() => setModalDate(null)}
        />
      )}
    </div>
  );
}

export default ShiftForm;
