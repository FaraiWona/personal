// File: src/pages/HomePage.jsx
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function HomePage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const savedEvents = JSON.parse(localStorage.getItem('events')) || [];
    setEvents(savedEvents);
  }, []);

  // Determine grid classes dynamically based on number of events
  const getGridClasses = () => {
    if (events.length === 0) return '';
    if (events.length === 1) return 'grid grid-cols-1 place-items-center';
    if (events.length === 2) return 'grid grid-cols-1 sm:grid-cols-2 place-items-center';
    return 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Upcoming Events
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-xl text-gray-500">
            Discover and book tickets for exciting events near you
          </p>
        </div>

        {/* Events Grid */}
        {events.length > 0 ? (
          <div className={getGridClasses()}>
            {events.map((event) => (
              <div
                key={event.id}
                className="flex flex-col rounded-xl shadow-lg overflow-hidden bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 w-full max-w-sm"
              >
                <div className="flex-1 p-6 flex flex-col">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{event.title}</h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center text-gray-700">
                        <svg
                          className="h-5 w-5 text-gray-400 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span>
                          {new Date(event.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-700">
                        <svg
                          className="h-5 w-5 text-gray-400 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span>${parseFloat(event.price).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Link
                      to={`/buy/${event.id}`}
                      className="w-full flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors duration-200"
                    >
                      Get Tickets
                      <svg
                        className="ml-2 -mr-1 w-5 h-5"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-2 text-lg font-medium text-gray-900">No events available</h3>
            <p className="mt-1 text-gray-500">
              Check back later or create an event in the admin panel.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;

