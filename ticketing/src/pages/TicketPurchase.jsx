import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

function TicketPurchase() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const allEvents = JSON.parse(localStorage.getItem('events')) || [];
    const foundEvent = allEvents.find((e) => e.id === eventId);
    setEvent(foundEvent);
  }, [eventId]);

  const handlePurchase = (e) => {
    e.preventDefault();
    alert(`Successfully purchased ${quantity} ticket(s) for ${event.title}`);
    setName('');
    setEmail('');
    setQuantity(1);
  };

  if (!event) {
    return <div className="p-4 text-center text-gray-600 text-sm">Event not found.</div>;
  }

  const totalPrice = quantity * parseFloat(event.price || 0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-sm w-full bg-white border border-gray-200 p-6 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Purchase Ticket</h2>

        <form onSubmit={handlePurchase} className="space-y-3">
          <input
            className="border border-gray-300 p-2 w-full rounded text-sm"
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="border border-gray-300 p-2 w-full rounded text-sm"
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="border border-gray-300 p-2 w-full rounded text-sm"
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
            placeholder="Tickets"
            required
          />

          <div className="text-right text-gray-700 text-sm font-medium">
            Total: ${totalPrice.toFixed(2)}
          </div>

          <button
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 w-full rounded"
            type="submit"
          >
            Confirm
          </button>
        </form>
      </div>
    </div>
  );
}

export default TicketPurchase;
