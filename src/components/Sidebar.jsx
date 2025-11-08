import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isToday, addMonths, subMonths, isSameDay } from 'date-fns';

const Sidebar = ({ currentDate, setCurrentDate, events, onNewEventClick, onMyEventsClick }) => {
  const [sidebarDate, setSidebarDate] = useState(currentDate);
  const [profile, setProfile] = useState({
    username: 'User',
    email: ''
  });
  const [editMode, setEditMode] = useState(false);
  const [formValues, setFormValues] = useState({
    username: 'User',
    email: ''
  });

  useEffect(() => {
    setSidebarDate(currentDate);
  }, [currentDate]);

  const monthStart = startOfMonth(sidebarDate);
  const monthEnd = endOfMonth(sidebarDate);
  const weekStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const allDays = eachDayOfInterval({ start: weekStart, end: weekEnd });
  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  function selectDate(date) {
    setSidebarDate(date);
    setCurrentDate(date);
  }

  function goToPrevMonth() {
    const prevMonth = subMonths(sidebarDate, 1);
    setSidebarDate(prevMonth);
    setCurrentDate(prevMonth);
  }

  function goToNextMonth() {
    const nextMonth = addMonths(sidebarDate, 1);
    setSidebarDate(nextMonth);
    setCurrentDate(nextMonth);
  }

  function openNewEvent() {
    onNewEventClick();
  }

  function openMyEvents() {
    onMyEventsClick();
  }

  function startEditing() {
    setEditMode(true);
    setFormValues({
      username: profile.username,
      email: profile.email
    });
  }

  function saveProfile() {
    const usernameTrimmed = formValues.username.trim();
    const emailTrimmed = formValues.email.trim();
    
    if (usernameTrimmed && emailTrimmed) {
      setProfile({
        username: usernameTrimmed,
        email: emailTrimmed
      });
      setEditMode(false);
    }
  }

  function cancelEditing() {
    setEditMode(false);
    setFormValues({
      username: profile.username,
      email: profile.email
    });
  }

  function countEvents(date) {
    const dateString = format(date, 'yyyy-MM-dd');
    const matchingEvents = events.filter(event => event.date === dateString);
    return matchingEvents.length;
  }

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-96 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 border-r-2 border-purple-300 flex-col py-8 px-8 z-10 overflow-y-auto shadow-2xl">
      <div className="mb-8">
        <h1 className="text-6xl font-bold text-gray-900 mb-2">Calendar</h1>
        <p className="text-gray-600 text-2xl">Manage your events</p>
      </div>

      <div className="space-y-4 mb-8">
        <button
          onClick={openNewEvent}
          className="w-full flex items-center gap-4 px-6 py-4 bg-green-500 text-white rounded-xl font-semibold text-2xl shadow-md hover:bg-green-600 transition-all duration-200 active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Event
        </button>

        <button
          onClick={openMyEvents}
          className="w-full flex items-center gap-4 px-6 py-4 bg-purple-500 text-white rounded-xl font-semibold text-2xl shadow-md hover:bg-purple-600 transition-all duration-200 active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          My Events
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-4 mb-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={goToPrevMonth}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors active:scale-95"
            aria-label="Previous month"
          >
            ←
          </button>
          <h3 className="text-lg font-semibold text-gray-900">
            {format(sidebarDate, 'MMM yyyy')}
          </h3>
          <button
            onClick={goToNextMonth}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors active:scale-95"
            aria-label="Next month"
          >
            →
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayLabels.map((day, idx) => {
            return (
              <div
                key={idx}
                className="text-center text-xs font-semibold text-purple-500 py-1"
              >
                {day}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {allDays.map((day, idx) => {
            const belongsToMonth = isSameMonth(day, sidebarDate);
            const isTodayDate = isToday(day);
            const isSelectedDate = isSameDay(day, currentDate);
            const eventsOnDay = countEvents(day);
            const hasAnyEvents = eventsOnDay > 0;

            let buttonClass = 'relative w-8 h-8 rounded-lg text-sm font-medium transition-all duration-200 active:scale-95 ';
            
            if (isSelectedDate) {
              buttonClass += 'bg-blue-500 text-white shadow-md';
            } else if (isTodayDate) {
              buttonClass += 'bg-blue-100 text-blue-700';
            } else if (belongsToMonth) {
              buttonClass += 'text-gray-900 hover:bg-purple-100';
            } else {
              buttonClass += 'text-gray-400 hover:bg-gray-50';
            }

            return (
              <button
                key={idx}
                onClick={() => selectDate(day)}
                className={buttonClass}
              >
                {format(day, 'd')}
                {hasAnyEvents && !isSelectedDate && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-500 rounded-full"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-auto pt-6 border-t border-purple-200">
        {!editMode ? (
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {profile.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <div className="text-2xl font-semibold text-gray-900">{profile.username}</div>
              <div className="text-2xl text-gray-500 flex items-center gap-2">
                {profile.email || 'Click to add email'}
                <button 
                  onClick={startEditing}
                  className="text-purple-500 hover:text-purple-700 transition-colors active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Username</label>
              <input
                type="text"
                value={formValues.username}
                onChange={(e) => {
                  setFormValues({ ...formValues, username: e.target.value });
                }}
                className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none text-sm"
                placeholder="Enter username"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={formValues.email}
                onChange={(e) => {
                  setFormValues({ ...formValues, email: e.target.value });
                }}
                className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:outline-none text-sm"
                placeholder="Enter email"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={saveProfile}
                className="flex-1 px-3 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors active:scale-95"
              >
                Save
              </button>
              <button
                onClick={cancelEditing}
                className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors active:scale-95"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
