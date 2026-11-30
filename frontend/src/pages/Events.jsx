import React, { useEffect, useState } from 'react';
import { getEvents, getErrorMessage, publishEvent, rsvpToEvent } from '../services/api';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import CalendarView from '../components/CalendarView';

export default function Events({ user, onViewEvent }) {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [backendOk, setBackendOk] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getEvents();
      setBackendOk(true);
      setEvents(data);
    } catch (e) {
      setBackendOk(false);
      setError(getErrorMessage(e, 'Cannot connect to Spring Boot. Start the backend on http://localhost:8080.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  useEffect(() => {
    const expired = () => setError('Your login session expired. Please log in again.');
    window.addEventListener('vep-auth-expired', expired);
    return () => window.removeEventListener('vep-auth-expired', expired);
  }, []);

  const rsvp = async (event) => {
    if (!user) { setError('Please log in to RSVP.'); return; }
    try {
      await rsvpToEvent(event.id, user.name);
      await load();
    } catch (e) {
      setError(getErrorMessage(e, 'RSVP failed.'));
    }
  };

  const publish = async (id) => {
    try {
      await publishEvent(id);
      await load();
    } catch (e) {
      setError(getErrorMessage(e, 'Publish failed.'));
    }
  };

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">EVENT MANAGEMENT</span>
          <h1>Upcoming Events</h1>
          <p>Discover conferences, workshops, webinars and networking events.</p>
        </div>
        <div className={`backend-status ${backendOk ? 'online' : 'offline'}`}>
          <span /> {backendOk ? 'Backend connected' : 'Backend unavailable'}
        </div>
      </div>

      {error && <div className="alert error"><b>Error:</b> {error}</div>}
      {loading && <div className="panel loading">Loading events...</div>}

      {!loading && <div className="layout">
        <div>
          <EventForm user={user} onEventCreated={load} />
          <section className="panel">
            <div className="section-title"><h2>All Events</h2><span>{events.length} event(s)</span></div>
            <EventList events={events} onRSVP={rsvp} onPublish={publish} user={user} onViewEvent={onViewEvent} />
          </section>
        </div>
        <CalendarView events={events} />
      </div>}
    </main>
  );
}
