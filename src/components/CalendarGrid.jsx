import React from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isToday, addMonths, subMonths, startOfToday } from 'date-fns';

const CalendarGrid = ({ currentDate, setCurrentDate, events, onDateClick }) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function findEventsForDay(date) {
    const formattedDate = format(date, 'yyyy-MM-dd');
    return events.filter(event => {
      return event.date === formattedDate;
    });
  }

  function navigateBack() {
    const previousMonth = subMonths(currentDate, 1);
    setCurrentDate(previousMonth);
  }

  function navigateForward() {
    const nextMonth = addMonths(currentDate, 1);
    setCurrentDate(nextMonth);
  }

  function jumpToToday() {
    const today = startOfToday();
    setCurrentDate(today);
  }

  function handleCellClick(date) {
    if (onDateClick) {
      onDateClick(date);
    }
  }

  return (
    <div className="flex-1 md:ml-96 p-6 md:p-8 calendar-animated-bg min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-purple-900 mb-2">
              {format(currentDate, 'MMMM yyyy')}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={jumpToToday}
              className="px-5 py-2.5 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
            >
              Today
            </button>
            <button
              onClick={navigateBack}
              className="w-10 h-10 rounded-xl bg-white border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
              aria-label="Previous month"
            >
              ←
            </button>
            <button
              onClick={navigateForward}
              className="w-10 h-10 rounded-xl bg-white border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
              aria-label="Next month"
            >
              →
            </button>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-purple-100 p-6 md:p-8 overflow-x-auto">
          <div className="grid grid-cols-7 gap-3 mb-4 min-w-[800px]">
            {weekdayNames.map((day) => {
              return (
                <div
                  key={day}
                  className="text-center text-xl md:text-2xl font-bold text-purple-600 py-3"
                >
                  {day}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-7 gap-3 min-w-[800px]">
            {calendarDays.map((day, idx) => {
              const dayEvents = findEventsForDay(day);
              const inCurrentMonth = isSameMonth(day, currentDate);
              const isTodayDate = isToday(day);
              const totalEvents = dayEvents.length;

              let cellClass = 'min-h-[160px] md:min-h-[180px] p-3 rounded-2xl border-2 transition-all duration-200 cursor-pointer ';
              
              if (isTodayDate) {
                cellClass += 'bg-blue-100 border-blue-500 shadow-lg scale-105';
              } else if (inCurrentMonth) {
                cellClass += 'bg-white border-gray-500 hover:border-purple-400 hover:shadow-md hover:scale-[1.02]';
              } else {
                cellClass += 'bg-gray-50/50 border-gray-400 text-gray-400';
              }

              let dateClass = 'text-xl md:text-2xl font-bold ';
              if (isTodayDate) {
                dateClass += 'text-blue-700';
              } else if (inCurrentMonth) {
                dateClass += 'text-gray-900';
              } else {
                dateClass += 'text-gray-400';
              }

              return (
                <div
                  key={idx}
                  onClick={() => handleCellClick(day)}
                  className={cellClass}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={dateClass}>
                      {format(day, 'd')}
                    </div>
                    {isTodayDate && totalEvents > 0 && (
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-blue-700 text-xs font-bold shadow-md">
                        {totalEvents}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    {dayEvents.slice(0, 3).map((event, eventIdx) => {
                      return (
                        <div
                          key={eventIdx}
                          className="text-xs rounded-lg px-2 py-2 text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer"
                          style={{ backgroundColor: event.color }}
                          title={`${event.title} (${event.startTime} - ${event.endTime})`}
                          onClick={(e) => {
                            e.stopPropagation();
                            alert(`${event.title}\n${event.startTime} - ${event.endTime}`);
                          }}
                        >
                          <div className="font-semibold truncate mb-0.5">{event.title}</div>
                          <div className="opacity-90 text-[10px]">
                            {event.startTime} - {event.endTime}
                          </div>
                        </div>
                      );
                    })}
                    {dayEvents.length > 3 && (
                      <div className="text-xs text-gray-500 font-medium px-2 py-1 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
                        +{dayEvents.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarGrid;
