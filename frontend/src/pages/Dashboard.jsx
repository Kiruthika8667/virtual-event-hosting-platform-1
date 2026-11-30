import React, { useEffect, useState } from 'react';
import { getDashboard, getEvents, getSessions, getBooths, getErrorMessage } from '../services/api';

export default function Dashboard({ user, onNavigate, onViewEvent }) {
  const [d, setD] = useState(null);
  const [events, setEvents] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [featuredBooths, setFeaturedBooths] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [dashboard, eventData] = await Promise.all([getDashboard(), getEvents()]);
        const visibleEvents = eventData.slice(0, 6);
        const sessionGroups = await Promise.all(visibleEvents.slice(0, 4).map(async (event) => {
          try { return (await getSessions(event.id)).map(s => ({ ...s, eventTitle: event.title, eventId: event.id })); }
          catch { return []; }
        }));
        const boothGroups = await Promise.all(visibleEvents.slice(0, 4).map(async (event) => {
          try { return (await getBooths(event.id)).map(b => ({ ...b, eventTitle: event.title, eventId: event.id })); }
          catch { return []; }
        }));
        if (active) {
          setD(dashboard);
          setEvents(eventData);
          setUpcomingSessions(sessionGroups.flat().sort((a,b) => new Date(a.startTime) - new Date(b.startTime)).slice(0, 4));
          setFeaturedBooths(boothGroups.flat().slice(0, 4));
        }
      } catch (e) {
        if (active) setError(getErrorMessage(e, 'Unable to load dashboard.'));
      } finally { if (active) setLoading(false); }
    };
    load();
    return () => { active = false; };
  }, []);

  const canManage = user && (user.role === 'ORGANIZER' || user.role === 'ADMIN');

  return (
    <main className="page dashboard-page">
      <div className="dashboard-hero">
        <div>
          <span className="eyebrow">MY DASHBOARD</span>
          <h1>Welcome back, {user.name}</h1>
          <p>Manage your events, sessions and exhibitors from one place.</p>
        </div>
        {canManage && <button className="primary" onClick={() => onNavigate('events')}>+ Create event</button>}
      </div>

      {error && <div className="alert error"><b>Error:</b> {error}</div>}
      {loading && <div className="panel loading">Loading your dashboard...</div>}

      {d && <>
        <div className="stats">
          <div className="stat stat-events"><b>{d.totalEvents}</b><span>Events</span><small>Available on the platform</small></div>
          <div className="stat stat-sessions"><b>{d.totalSessions}</b><span>Sessions</span><small>Event programs &amp; talks</small></div>
          <div className="stat stat-registrations"><b>{d.totalRegistrations}</b><span>Registrations</span><small>Confirmed RSVPs</small></div>
          <div className="stat stat-booths"><b>{d.totalBooths}</b><span>Virtual Booths</span><small>Exhibitors &amp; sponsors</small></div>
        </div>

        <div className="dashboard-columns">
          <section className="panel">
            <div className="section-title"><div><span className="eyebrow">EVENTS</span><h2>Upcoming events</h2></div><button className="text-link" onClick={() => onNavigate('events')}>View all</button></div>
            {events.length === 0 ? <div className="empty">No events available yet.</div> : <div className="dashboard-event-list">
              {events.slice(0, 4).map(event => <button className="dashboard-event" key={event.id} onClick={() => onViewEvent(event)}>
                <div className="date-tile"><b>{new Date(event.dateTime).toLocaleDateString('en-IN',{day:'2-digit'})}</b><span>{new Date(event.dateTime).toLocaleDateString('en-IN',{month:'short'}).toUpperCase()}</span></div>
                <div className="dashboard-event-info"><h3>{event.title}</h3><p>{event.type?.replaceAll('_',' ')} · {event.status}</p></div><span className="arrow">→</span>
              </button>)}
            </div>}
          </section>

          <section className="panel">
            <div className="section-title"><div><span className="eyebrow">PROGRAM</span><h2>Upcoming sessions</h2></div></div>
            {upcomingSessions.length === 0 ? <div className="empty">Sessions will appear here when an organizer adds them to an event.</div> : <div className="mini-list">
              {upcomingSessions.map(s => <div className="mini-item" key={s.id}><div className="time-chip">{new Date(s.startTime).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</div><div><b>{s.title}</b><span>{s.eventTitle} · {s.speakerName}</span></div></div>)}
            </div>}
          </section>
        </div>

        <section className="panel">
          <div className="section-title"><div><span className="eyebrow">EXHIBITION</span><h2>Virtual booths</h2></div></div>
          {featuredBooths.length === 0 ? <div className="empty">Virtual booths will appear here when exhibitors or organizers add them to an event.</div> : <div className="booth-grid">
            {featuredBooths.map(b => <div className="booth-card" key={b.id}><div className="booth-logo">{b.name.slice(0,1).toUpperCase()}</div><div><h3>{b.name}</h3><p>{b.eventTitle}</p><small>{b.visits} visits · {b.leads} leads</small></div></div>)}
          </div>}
        </section>
      </>}
    </main>
  );
}
