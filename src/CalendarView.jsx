import React, { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

function CalendarView() {
  const [events, setEvents] = useState([]);

  const handleDateClick = (arg) => {
    const title = prompt("근무자 이름을 입력하세요");
    if (title) {
      setEvents([...events, { title: `근무: ${title}`, date: arg.dateStr }]);
    }
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        events={events}
        dateClick={handleDateClick}
        height="auto"
      />
    </div>
  );
}

export default CalendarView;
