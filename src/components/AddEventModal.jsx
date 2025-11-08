import React, { useState } from 'react';
import { format } from 'date-fns';

const AddEventModal = ({ isOpen, onClose, onSave, selectedDate }) => {
  const defaultDate = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd');
  
  const [eventForm, setEventForm] = useState({
    title: '',
    date: defaultDate,
    startTime: '09:00',
    endTime: '10:00',
    color: '#f6be23'
  });

  const [validationErrors, setValidationErrors] = useState({});

  const availableColors = [
    { value: '#f6be23', label: 'Yellow' },
    { value: '#f6501e', label: 'Orange' },
    { value: '#3b82f6', label: 'Blue' },
    { value: '#22c55e', label: 'Green' },
    { value: '#8b5cf6', label: 'Purple' },
    { value: '#ef4444', label: 'Red' },
    { value: '#1e40af', label: 'Dark Blue' },
    { value: '#ec4899', label: 'Pink' }
  ];

  function updateField(e) {
    const fieldName = e.target.name;
    const fieldValue = e.target.value;
    
    setEventForm(prev => {
      return {
        ...prev,
        [fieldName]: fieldValue
      };
    });
    
    if (validationErrors[fieldName]) {
      setValidationErrors(prev => {
        return {
          ...prev,
          [fieldName]: ''
        };
      });
    }
  }

  function chooseColor(color) {
    setEventForm(prev => {
      return {
        ...prev,
        color: color
      };
    });
  }

  function updateDate(e) {
    const dateValue = e.target.value;
    setEventForm(prev => {
      return {
        ...prev,
        date: dateValue
      };
    });
  }

  function checkValidation() {
    const errorMessages = {};
    
    if (!eventForm.title.trim()) {
      errorMessages.title = 'Event title is required';
    }
    
    if (!eventForm.date) {
      errorMessages.date = 'Date is required';
    }
    
    if (!eventForm.startTime) {
      errorMessages.startTime = 'Start time is required';
    }
    
    if (!eventForm.endTime) {
      errorMessages.endTime = 'End time is required';
    }
    
    if (eventForm.startTime && eventForm.endTime) {
      const start = new Date(`2000-01-01T${eventForm.startTime}`);
      const end = new Date(`2000-01-01T${eventForm.endTime}`);
      if (end <= start) {
        errorMessages.endTime = 'End time must be after start time';
      }
    }
    
    setValidationErrors(errorMessages);
    const isValid = Object.keys(errorMessages).length === 0;
    return isValid;
  }

  function submitForm(e) {
    e.preventDefault();
    
    if (!checkValidation()) {
      return;
    }
    
    const newEvent = {
      date: eventForm.date,
      startTime: eventForm.startTime,
      endTime: eventForm.endTime,
      color: eventForm.color,
      title: eventForm.title.trim()
    };
    
    onSave(newEvent);
    
    setEventForm({
      title: '',
      date: format(new Date(), 'yyyy-MM-dd'),
      startTime: '09:00',
      endTime: '10:00',
      color: '#f6be23'
    });
    
    onClose();
  }

  function closeModal() {
    const resetDate = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd');
    
    setEventForm({
      title: '',
      date: resetDate,
      startTime: '09:00',
      endTime: '10:00',
      color: '#f6be23'
    });
    setValidationErrors({});
    onClose();
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={closeModal}
      />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 md:p-8 transform transition-all modal-enter">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Add New Event
          </h2>
          <button
            onClick={closeModal}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={submitForm} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Event Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={eventForm.title}
              onChange={updateField}
              placeholder="Enter event title"
              className={`w-full px-4 py-3 rounded-xl border-2 transition-all ${
                validationErrors.title 
                  ? 'border-red-300 focus:border-red-500' 
                  : 'border-gray-200 focus:border-purple-500'
              } focus:outline-none focus:ring-2 focus:ring-purple-200`}
            />
            {validationErrors.title && (
              <p className="mt-1 text-sm text-red-500">{validationErrors.title}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="date"
                name="date"
                value={eventForm.date}
                onChange={updateDate}
                className={`w-full px-4 py-3 pr-12 rounded-xl border-2 transition-all ${
                  validationErrors.date 
                    ? 'border-red-300 focus:border-red-500' 
                    : 'border-gray-200 focus:border-purple-500'
                } focus:outline-none focus:ring-2 focus:ring-purple-200`}
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            {validationErrors.date && (
              <p className="mt-1 text-sm text-red-500">{validationErrors.date}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Start Time <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="time"
                  name="startTime"
                  value={eventForm.startTime}
                  onChange={updateField}
                  className={`w-full px-4 py-3 pr-12 rounded-xl border-2 transition-all ${
                    validationErrors.startTime 
                      ? 'border-red-300 focus:border-red-500' 
                      : 'border-gray-200 focus:border-purple-500'
                  } focus:outline-none focus:ring-2 focus:ring-purple-200`}
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              {validationErrors.startTime && (
                <p className="mt-1 text-sm text-red-500">{validationErrors.startTime}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                End Time <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="time"
                  name="endTime"
                  value={eventForm.endTime}
                  onChange={updateField}
                  className={`w-full px-4 py-3 pr-12 rounded-xl border-2 transition-all ${
                    validationErrors.endTime 
                      ? 'border-red-300 focus:border-red-500' 
                      : 'border-gray-200 focus:border-purple-500'
                  } focus:outline-none focus:ring-2 focus:ring-purple-200`}
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              {validationErrors.endTime && (
                <p className="mt-1 text-sm text-red-500">{validationErrors.endTime}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Color
            </label>
            <div className="grid grid-cols-8 gap-2">
              {availableColors.map((colorOption) => {
                const isSelected = eventForm.color === colorOption.value;
                
                return (
                  <button
                    key={colorOption.value}
                    type="button"
                    onClick={() => chooseColor(colorOption.value)}
                    className={`w-10 h-10 rounded-xl transition-all transform ${
                      isSelected
                        ? 'ring-4 ring-purple-300 scale-110 shadow-lg'
                        : 'hover:scale-105 hover:shadow-md'
                    }`}
                    style={{ backgroundColor: colorOption.value }}
                    title={colorOption.label}
                  >
                    {isSelected && (
                      <svg className="w-6 h-6 mx-auto text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200 active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95"
            >
              Save Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEventModal;
