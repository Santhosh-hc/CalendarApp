import React, { useState } from 'react';
import { startOfToday } from 'date-fns';
import Sidebar from './components/Sidebar';
import CalendarGrid from './components/CalendarGrid';
import AddEventModal from './components/AddEventModal';
import MyEventsModal from './components/MyEventsModal';
import { events as initialEvents } from './data/events';

function CalendarApp() {
  const [selectedDate, setSelectedDate] = useState(startOfToday());
  const [eventList, setEventList] = useState(initialEvents);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEventsModal, setShowEventsModal] = useState(false);
  const [dateForNewEvent, setDateForNewEvent] = useState(null);

  function openAddEvent() {
    setDateForNewEvent(selectedDate);
    setShowAddModal(true);
  }

  function handleDateSelection(date) {
    setDateForNewEvent(date);
    setShowAddModal(true);
  }

  function addNewEvent(eventData) {
    setEventList(prevEvents => {
      return [...prevEvents, eventData];
    });
  }

  function removeEvent(eventIndex) {
    const confirmDelete = window.confirm('Are you sure you want to delete this event?');
    if (confirmDelete) {
      setEventList(prevEvents => {
        return prevEvents.filter((_, index) => index !== eventIndex);
      });
    }
  }

  function closeAddModal() {
    setShowAddModal(false);
    setDateForNewEvent(null);
  }

  function openEventsModal() {
    setShowEventsModal(true);
  }

  function closeEventsModal() {
    setShowEventsModal(false);
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar 
        currentDate={selectedDate}
        setCurrentDate={setSelectedDate}
        events={eventList}
        onNewEventClick={openAddEvent}
        onMyEventsClick={openEventsModal}
      />
      <CalendarGrid 
        currentDate={selectedDate}
        setCurrentDate={setSelectedDate}
        events={eventList}
        onDateClick={handleDateSelection}
      />
      <AddEventModal
        isOpen={showAddModal}
        onClose={closeAddModal}
        onSave={addNewEvent}
        selectedDate={dateForNewEvent}
      />
      <MyEventsModal
        isOpen={showEventsModal}
        onClose={closeEventsModal}
        events={eventList}
        currentDate={selectedDate}
        onDeleteEvent={removeEvent}
      />
    </div>
  );
}

export default CalendarApp;
