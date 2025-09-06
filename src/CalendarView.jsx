import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

function CalendarView() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleDateClick = (arg) => {
    setSelectedEvent({
      start: arg.dateStr,
      end: arg.dateStr,
      display: "background", // 배경 색상
      backgroundColor: "#bfdbfe", // Tailwind bg-blue-200 색상
    });
  };

  const events = selectedEvent ? [selectedEvent] : [];

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        dateClick={handleDateClick}
        events={events}
        height="auto"
        headerToolbar={{ left: "", center: "title", right: "" }}
        dayHeaderClassNames={(arg) => {
          if (arg.date.getDay() === 0) return "text-red-500 font-bold";
          if (arg.date.getDay() === 6) return "text-blue-500 font-bold";
          return "";
        }}
      />
    </div>
  );
}

export default CalendarView;
