// File: src/pages/EventManager.jsx
import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

function EventManager() {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({ title: '', date: '', price: '', description: '' });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('events')) || [];
    setEvents(saved);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEvent = { id: uuidv4(), ...formData };
    const updated = [...events, newEvent];
    setEvents(updated);
    localStorage.setItem('events', JSON.stringify(updated));
    setFormData({ title: '', date: '', price: '', description: '' });
  };

  const handleDelete = (id) => {
    const filtered = events.filter((e) => e.id !== id);
    setEvents(filtered);
    localStorage.setItem('events', JSON.stringify(filtered));
  };

  const handleInvite = (event) => {
    alert(`Invitation sent for event: ${event.title}\nDate: ${event.date}\nPrice: $${event.price}`);
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Manage Events</h2>
      <form onSubmit={handleSubmit} className="space-y-2 mb-6">
        <input className="border p-2 w-full" type="text" placeholder="Event Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
        <input className="border p-2 w-full" type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
        <input className="border p-2 w-full" type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
        <textarea className="border p-2 w-full" placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required></textarea>
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Create Event</button>
      </form>

      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="border p-4 rounded shadow">
            <h3 className="text-lg font-semibold">{event.title}</h3>
            <p>{event.description}</p>
            <p>Date: {event.date}</p>
            <p>Price: ${event.price}</p>
            <div className="flex space-x-2 mt-2">
              <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={() => handleDelete(event.id)}>
                Delete
              </button>
              <button className="bg-blue-500 text-white px-3 py-1 rounded" onClick={() => handleInvite(event)}>
                Send Invitation
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventManager;
