import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

function Dashboard() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [formData, setFormData] = useState({ title: '', date: '', price: '', description: '' });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('events')) || [];
    setEvents(saved);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEvent = { id: uuidv4(), ticketsSold: 0, ...formData };
    const updated = [...events, newEvent];
    setEvents(updated);
    localStorage.setItem('events', JSON.stringify(updated));
    setFormData({ title: '', date: '', price: '', description: '' });
  };

  const chartData = selectedEvent
    ? [{ name: selectedEvent.title, tickets: selectedEvent.ticketsSold }]
    : events.map((e) => ({ name: e.title, tickets: e.ticketsSold }));

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      {/* Compact Card for Create Event */}
      <div className="max-w-md mb-6 bg-white rounded-xl shadow-md p-5">
        <h3 className="text-lg font-semibold mb-3">Create Event</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            className="w-full border p-2 rounded"
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <input
            className="w-full border p-2 rounded"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
          <input
            className="w-full border p-2 rounded"
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            required
          />
          <textarea
            className="w-full border p-2 rounded"
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
            Add Event
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Event List</h3>
          <ul className="space-y-2">
            {events.map((event) => (
              <li
                key={event.id}
                className="cursor-pointer p-3 border rounded hover:bg-gray-100"
                onClick={() => setSelectedEvent(event)}
              >
                {event.title}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Ticket Sales Chart</h3>
          <div className="h-80 bg-white p-4 rounded shadow">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="tickets" fill="#3182CE" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
