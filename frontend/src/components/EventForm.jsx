import React, { useState } from 'react';
import { createEvent, getErrorMessage } from '../services/api';

const initial = { title: '', description: '', type: 'CONFERENCE', dateTime: '', organizerName: '', eventLink: '', timeZone: 'Asia/Kolkata' };

export default function EventForm({ onEventCreated, user }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const isOrganizer = user && (user.role === 'ORGANIZER' || user.role === 'ADMIN');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setOk('');
    if (!isOrganizer) {
      setError('Event creation requires an Organizer or Admin account. Log out and create/login with the Organizer role.');
      return;
    }
    if (form.title.trim().length < 3) return setError('Title must contain at least 3 characters.');
    if (form.description.trim().length < 10) return setError('Description must contain at least 10 characters.');
    if (!form.dateTime || new Date(form.dateTime) <= new Date()) return setError('Event date and time must be in the future.');
    if (form.organizerName.trim().length < 2) return setError('Organizer name must contain at least 2 characters.');
    if (!/^https?:\/\/.+/.test(form.eventLink)) return setError('Event link must start with http:// or https://.');

    try {
      await createEvent({ ...form, title: form.title.trim(), description: form.description.trim(), organizerName: form.organizerName.trim(), eventLink: form.eventLink.trim() });
      setForm(initial);
      setOk('Event created successfully as Draft. Publish it when ready.');
      onEventCreated();
    } catch (e) {
      setError(getErrorMessage(e, 'Could not create the event.'));
    }
  };

  if (!user) return <section className="panel permission"><h2>Create Event</h2><p>Please log in as an <b>Organizer</b> or <b>Admin</b> to create an event.</p></section>;
  if (!isOrganizer) return <section className="panel permission"><div className="section-title"><h2>Create Event</h2><span>{user.role}</span></div><p>Event creation is restricted to <b>Organizer</b> and <b>Admin</b> roles for secure access control.</p></section>;

  return (
    <form className="panel form" onSubmit={submit}>
      <div className="section-title"><h2>Create Event</h2><span>Organizer/Admin</span></div>
      {error && <div className="alert error"><b>Error:</b> {error}</div>}
      {ok && <div className="alert success">{ok}</div>}
      <div className="grid2">
        <label>Title<input name="title" value={form.title} onChange={change} minLength="3" maxLength="100" required placeholder="AI Conference 2026" /></label>
        <label>Event type<select name="type" value={form.type} onChange={change}><option value="CONFERENCE">Conference</option><option value="WEBINAR">Webinar</option><option value="WORKSHOP">Workshop</option><option value="TRADE_SHOW">Trade Show</option><option value="NETWORKING">Networking</option></select></label>
      </div>
      <label>Description<textarea name="description" value={form.description} onChange={change} minLength="10" maxLength="2000" required placeholder="Describe the event..." /></label>
      <div className="grid2">
        <label>Date &amp; time<input type="datetime-local" name="dateTime" value={form.dateTime} onChange={change} required /></label>
        <label>Organizer name<input name="organizerName" value={form.organizerName} onChange={change} minLength="2" maxLength="100" required placeholder="Organizer name" /></label>
      </div>
      <label>Event link<input type="url" name="eventLink" value={form.eventLink} onChange={change} required placeholder="https://example.com/event" /></label>
      <button className="primary" type="submit">Create Event</button>
    </form>
  );
}
