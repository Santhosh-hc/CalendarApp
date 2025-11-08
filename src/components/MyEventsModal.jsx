import React from 'react';
import { format, parseISO, isSameMonth } from 'date-fns';

const MyEventsModal = ({ isOpen, onClose, events, currentDate, onDeleteEvent }) => {
  if (!isOpen) {
    return null;
  }

  const currentMonthEvents = events.filter(event => {
    try {
      const eventDate = parseISO(event.date);
      return isSameMonth(eventDate, currentDate);
    } catch (error) {
      return false;
    }
  });

  const sortedByDate = [...currentMonthEvents].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date);
    if (dateCompare !== 0) {
      return dateCompare;
    }
    return a.startTime.localeCompare(b.startTime);
  });

  const groupedByDate = sortedByDate.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = [];
    }
    acc[event.date].push(event);
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col modal-enter">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              My Events
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {format(currentDate, 'MMMM yyyy')} • {sortedByDate.length} event{sortedByDate.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {sortedByDate.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-gray-500 text-lg">No events scheduled for this month</p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedByDate).map(([date, dateEvents]) => {
                const eventDate = parseISO(date);
                const todayString = format(new Date(), 'yyyy-MM-dd');
                const isTodayDate = todayString === date;
                
                return (
                  <div key={date} className="border-l-4 pl-4" style={{ borderColor: dateEvents[0].color }}>
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className={`text-lg font-bold ${isTodayDate ? 'text-blue-600' : 'text-gray-900'}`}>
                        {format(eventDate, 'EEEE, MMMM d')}
                      </h3>
                      {isTodayDate && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                          Today
                        </span>
                      )}
                    </div>
                    <div className="space-y-2">
                      {dateEvents.map((event, eventIdx) => {
                        const eventIndex = events.findIndex(e => {
                          return e.date === event.date && 
                                 e.title === event.title && 
                                 e.startTime === event.startTime &&
                                 e.endTime === event.endTime &&
                                 e.color === event.color;
                        });
                        
                        return (
                          <div
                            key={`${date}-${eventIdx}-${event.title}`}
                            className="p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 group"
                            style={{ 
                              backgroundColor: `${event.color}15`,
                              borderLeft: `4px solid ${event.color}`
                            }}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 mb-1">{event.title}</h4>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                  <span className="flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {event.startTime} - {event.endTime}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-4 h-4 rounded-full shadow-sm"
                                  style={{ backgroundColor: event.color }}
                                />
                                {onDeleteEvent && eventIndex !== -1 && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onDeleteEvent(eventIndex);
                                    }}
                                    className="w-8 h-8 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 transition-all duration-200 opacity-0 group-hover:opacity-100"
                                    title="Delete event"
                                  >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyEventsModal;
