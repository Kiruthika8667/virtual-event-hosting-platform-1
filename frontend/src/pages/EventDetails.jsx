import React, { useEffect, useState } from 'react';
import { getEvent, getSessions, getBooths, createSession, createBooth, getErrorMessage } from '../services/api';

const sessionInitial = { title:'', description:'', type:'PRESENTATION', startTime:'', endTime:'', speakerName:'', moderatorName:'' };
const boothInitial = { name:'', description:'', logoUrl:'', websiteUrl:'' };

export default function EventDetails({ event: initialEvent, user, onBack }) {
  const [event, setEvent] = useState(initialEvent);
  const [sessions, setSessions] = useState([]);
  const [booths, setBooths] = useState([]);
  const [sessionForm, setSessionForm] = useState(sessionInitial);
  const [boothForm, setBoothForm] = useState(boothInitial);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const isOwner = !!(user && event?.organizer && Number(event.organizer.id) === Number(user.id));
  const canManage = user && (user.role === 'ADMIN' || (user.role === 'ORGANIZER' && isOwner));
  const canAddBooth = user && ['ORGANIZER','ADMIN','SPONSOR'].includes(user.role);

  const load = async () => {
    try {
      const [e,s,b] = await Promise.all([getEvent(initialEvent.id), getSessions(initialEvent.id), getBooths(initialEvent.id)]);
      setEvent(e); setSessions(s); setBooths(b);
    } catch (e) { setError(getErrorMessage(e, 'Could not load event details.')); }
  };
  useEffect(() => { load(); }, [initialEvent.id]);

  const submitSession = async e => {
    e.preventDefault(); setError(''); setMessage('');
    if (!sessionForm.startTime || !sessionForm.endTime || new Date(sessionForm.endTime) <= new Date(sessionForm.startTime)) return setError('Session end time must be after the start time.');
    try { await createSession(initialEvent.id, sessionForm); setSessionForm(sessionInitial); setMessage('Session added successfully.'); load(); }
    catch (x) { setError(getErrorMessage(x, 'Could not add session.')); }
  };
  const submitBooth = async e => {
    e.preventDefault(); setError(''); setMessage('');
    try { await createBooth(initialEvent.id, boothForm); setBoothForm(boothInitial); setMessage('Virtual booth added successfully.'); load(); }
    catch (x) { setError(getErrorMessage(x, 'Could not add booth.')); }
  };

  return <main className="page details-page">
    <button className="back-link" onClick={onBack}>← Back to events</button>
    <section className="detail-hero panel">
      <div><span className="event-badge">{event.type?.replaceAll('_',' ')}</span><h1>{event.title}</h1><p>{event.description}</p><div className="detail-meta"><span>📅 {new Date(event.dateTime).toLocaleString('en-IN')}</span><span>👤 {event.organizerName}</span><span>● {event.status}</span></div></div>
      <a className="primary link-button" href={event.eventLink} target="_blank" rel="noreferrer">Open event link</a>
    </section>
    {message && <div className="alert success">{message}</div>}{error && <div className="alert error"><b>Error:</b> {error}</div>}

    <div className="detail-grid">
      <section className="panel"><div className="section-title"><div><span className="eyebrow">PROGRAM</span><h2>Sessions <span className="count-pill">{sessions.length}</span></h2></div></div>
        {sessions.length ? <div className="session-list">{sessions.map(s=><div className="session-card" key={s.id}><div className="session-time"><b>{new Date(s.startTime).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</b><span>{new Date(s.endTime).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</span></div><div><h3>{s.title}</h3><p>{s.description}</p><small>{s.type?.replaceAll('_',' ')} · Speaker: {s.speakerName}{s.moderatorName ? ` · Moderator: ${s.moderatorName}` : ''}</small></div></div>)}</div> : <div className="empty">No sessions added to this event yet.</div>}
      </section>
      <section className="panel"><div className="section-title"><div><span className="eyebrow">EXHIBITION</span><h2>Virtual booths <span className="count-pill">{booths.length}</span></h2></div></div>
        {booths.length ? <div className="booth-grid">{booths.map(b=><div className="booth-card" key={b.id}><div className="booth-logo">{b.name.slice(0,1).toUpperCase()}</div><div><h3>{b.name}</h3><p>{b.description}</p><small>{b.visits} visits · {b.leads} leads</small>{b.websiteUrl && <a href={b.websiteUrl} target="_blank" rel="noreferrer">Visit website →</a>}</div></div>)}</div> : <div className="empty">No virtual booths added to this event yet.</div>}
      </section>
    </div>

    {(canManage || canAddBooth) && <div className="detail-grid manage-grid">
      {canManage && <form className="panel form" onSubmit={submitSession}><div className="section-title"><div><span className="eyebrow">ORGANIZER TOOLS</span><h2>Add session</h2></div></div><div className="grid2"><label>Session title<input value={sessionForm.title} onChange={e=>setSessionForm({...sessionForm,title:e.target.value})} minLength="3" maxLength="120" required /></label><label>Type<select value={sessionForm.type} onChange={e=>setSessionForm({...sessionForm,type:e.target.value})}><option value="PRESENTATION">Presentation</option><option value="WORKSHOP">Workshop</option><option value="PANEL">Panel</option><option value="KEYNOTE">Keynote</option><option value="NETWORKING">Networking</option></select></label></div><label>Description<textarea value={sessionForm.description} onChange={e=>setSessionForm({...sessionForm,description:e.target.value})} maxLength="1500" /></label><div className="grid2"><label>Start<input type="datetime-local" value={sessionForm.startTime} onChange={e=>setSessionForm({...sessionForm,startTime:e.target.value})} required /></label><label>End<input type="datetime-local" value={sessionForm.endTime} onChange={e=>setSessionForm({...sessionForm,endTime:e.target.value})} required /></label></div><div className="grid2"><label>Speaker name<input value={sessionForm.speakerName} onChange={e=>setSessionForm({...sessionForm,speakerName:e.target.value})} required /></label><label>Moderator name<input value={sessionForm.moderatorName} onChange={e=>setSessionForm({...sessionForm,moderatorName:e.target.value})} /></label></div><button className="primary" type="submit">Add session</button></form>}
      {canAddBooth && <form className="panel form" onSubmit={submitBooth}><div className="section-title"><div><span className="eyebrow">EXHIBITOR TOOLS</span><h2>Add virtual booth</h2></div></div><label>Company / booth name<input value={boothForm.name} onChange={e=>setBoothForm({...boothForm,name:e.target.value})} minLength="2" maxLength="120" required /></label><label>Description<textarea value={boothForm.description} onChange={e=>setBoothForm({...boothForm,description:e.target.value})} maxLength="1000" /></label><label>Logo URL<input type="url" value={boothForm.logoUrl} onChange={e=>setBoothForm({...boothForm,logoUrl:e.target.value})} placeholder="https://..." /></label><label>Website URL<input type="url" value={boothForm.websiteUrl} onChange={e=>setBoothForm({...boothForm,websiteUrl:e.target.value})} placeholder="https://..." /></label><button className="primary" type="submit">Add booth</button></form>}
    </div>}
  </main>;
}
