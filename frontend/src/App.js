import React,{useState} from 'react';
import Header from './components/Header'; import Footer from './components/Footer'; import Home from './pages/Home'; import Events from './pages/Events'; import Login from './pages/Login'; import Signup from './pages/Signup'; import Dashboard from './pages/Dashboard'; import EventDetails from './pages/EventDetails'; import './App.css';
export default function App(){
 const [page,setPage]=useState('home');
 const [selectedEvent,setSelectedEvent]=useState(null);
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('vep_user'))}catch{return null}});
 React.useEffect(()=>{const expired=()=>{setUser(null);setPage('login')};window.addEventListener('vep-auth-expired',expired);return()=>window.removeEventListener('vep-auth-expired',expired)},[]);
 const logout=()=>{localStorage.removeItem('vep_token');localStorage.removeItem('vep_user');setUser(null);setPage('home')};
 const viewEvent=(event)=>{setSelectedEvent(event);setPage('details')};
 let content=page==='events'?<Events user={user} onViewEvent={viewEvent}/>:page==='details'&&selectedEvent?<EventDetails event={selectedEvent} user={user} onBack={()=>setPage('events')}/>:page==='login'?<Login onLogin={u=>{setUser(u);setPage('events')}} onNavigate={setPage}/>:page==='signup'?<Signup onLogin={u=>{setUser(u);setPage('events')}} onNavigate={setPage}/>:page==='dashboard'&&user?<Dashboard user={user} onNavigate={setPage} onViewEvent={viewEvent}/>:<Home onNavigate={setPage}/>;
 return <div className="app"><Header user={user} onLogout={logout} onNavigate={setPage}/>{content}<Footer/></div>
}
