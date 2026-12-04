import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import './App.css';

interface Booking {
  id: number;
  name: string;
  service: string;
  date: string;
}

const API = 'http://localhost:3000/bookings';

function App() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [name, setName] = useState('');
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  async function loadBookings() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error();
      setBookings(await response.json());
      setError('');
    } catch {
      setError('Unable to load bookings.');
    }
  }

  useEffect(() => {
    void loadBookings();
  }, []);

  async function createBooking(e: FormEvent) {
    e.preventDefault();

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, service, date }),
      });

      if (!response.ok) throw new Error();

      setName('');
      setService('');
      setDate('');
      await loadBookings();
    } catch {
      setError('Unable to create booking.');
    }
  }

  async function cancelBooking(id: number) {
    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error();
      await loadBookings();
    } catch {
      setError('Unable to cancel booking.');
    }
  }

  return (
    <main className="container">
      <h1>Booking Platform</h1>
      <p>Book and manage your appointments.</p>

      <form onSubmit={createBooking}>
        <h2>New Booking</h2>

        <label htmlFor="name">Full name</label>
        <input
          id="name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="service">Service</label>
        <select
          id="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          required
        >
          <option value="">Select a service</option>
          <option value="Consultation">Consultation</option>
          <option value="Meeting">Meeting</option>
          <option value="Appointment">Appointment</option>
        </select>

        <label htmlFor="date">Booking date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">Create Booking</button>
      </form>

      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}

      <h2>Existing Bookings</h2>

      {bookings.length === 0 && <p>No bookings yet.</p>}

      {bookings.map((booking) => (
        <div className="booking" key={booking.id}>
          <div>
            <strong>{booking.name}</strong>
            <p>{booking.service}</p>
            <p>{booking.date.slice(0, 10)}</p>
          </div>

          <button className="cancel" onClick={() => cancelBooking(booking.id)}>
            Cancel
          </button>
        </div>
      ))}
    </main>
  );
}

export default App;
