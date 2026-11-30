'use client';
import {useEffect,useState,type FormEvent} from 'react';
import {WhatsAppIcon} from './ContactButtons';
import {vehicles,whatsapp} from '../lib/site';

function indiaToday(){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const part=(type:string)=>parts.find(p=>p.type===type)?.value||'';
 return `${part('year')}-${part('month')}-${part('day')}`;
}
export default function Booking({origin='',destination='',compact=false}:{origin?:string;destination?:string;compact?:boolean}){
 const [from,setFrom]=useState(origin),[to,setTo]=useState(destination);
 const [trip,setTrip]=useState('One way'),[date,setDate]=useState(''),[today,setToday]=useState('');
 const [vehicle,setVehicle]=useState('Innova Crysta'),[expanded,setExpanded]=useState(!compact),[error,setError]=useState('');
 useEffect(()=>{setToday(indiaToday())},[]);
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const pickup=from.trim(),drop=to.trim();
  if(!pickup||!drop){setError('Please enter your pickup and drop locations.');return;}
  if(pickup.toLowerCase()===drop.toLowerCase()){setError('Please enter different pickup and drop locations.');return;}
  if(!date||date<indiaToday()){setError('Please select today or a future travel date.');return;}
  setError('');
  if(!expanded){setExpanded(true);return;}
  const data=new FormData(e.currentTarget);
  const time=String(data.get('time')||''),name=String(data.get('name')||'').trim(),mobile=String(data.get('mobile')||'').trim(),returnDate=String(data.get('returnDate')||'');
  if(!time||!name||!/^[6-9][0-9]{9}$/.test(mobile)){setError('Please enter your pickup time, name and valid 10-digit mobile number.');return;}
  if(trip==='Round trip'&&(!returnDate||returnDate<date)){setError('Please select a valid return date.');return;}
  const lines=['Hi PondyRide, I would like to book a taxi.','Trip: '+trip,'Pickup location: '+pickup,'Drop location: '+drop,'Travel date: '+date,'Pickup time: '+time+' IST',...(trip==='Round trip'?['Return date: '+returnDate]:[]),'Vehicle: '+vehicle,'Name: '+name,'Mobile: '+mobile];
  window.location.href=whatsapp+'?text='+encodeURIComponent(lines.join('\n'));
 }
 return <div id="booking" className={'hero-card'+(compact?' compact-booking':'')}>
  <h2>{compact?'Book Your Taxi':'Book Your Ride'}</h2>
  {expanded&&<><p>Share your trip details to request a booking.</p><div className="trip-tabs">{['One way','Round trip'].map(t=><button key={t} type="button" aria-pressed={trip===t} onClick={()=>setTrip(t)} className={'trip-tab '+(trip===t?'active':'')}>{t==='One way'?'🏁 One Way':'🔄 Return Trip'}</button>)}</div></>}
  <form onSubmit={submit}>
   <div className="form-row">
    <label className="form-field">Pickup location<input required type="text" name="pickup" value={from} onChange={e=>setFrom(e.target.value)} maxLength={200} placeholder="Enter pickup location" /></label>
    <label className="form-field">Drop location<input required type="text" name="drop" value={to} onChange={e=>setTo(e.target.value)} maxLength={200} placeholder="Enter destination" /></label>
   </div>
   <div className="form-row">
    <label className="form-field">Pickup date<input required type="date" min={today||undefined} value={date} onChange={e=>setDate(e.target.value)}/></label>
    <label className="form-field">Cab type<select required name="vehicle" value={vehicle} onChange={e=>setVehicle(e.target.value)}>{vehicles.map(v=><option key={v.name}>{v.name}</option>)}</select></label>
   </div>
   {expanded&&<>
<label className="form-field">
  Pickup time (IST)
  <input
    required
    type="time"
    name="time"
  />
  <span className="text-xs text-slate-400">
    e.g., 09:30 AM
  </span>
</label>    {trip==='Round trip'&&<label className="form-field">Return date<input required type="date" name="returnDate" min={date||today||undefined}/></label>}
    <div className="form-row">
     <label className="form-field">Your name<input required name="name" autoComplete="name" maxLength={80} placeholder="Full name" /></label>
     <label className="form-field">Phone number<input required name="mobile" type="tel" inputMode="numeric" maxLength={10} pattern="[6-9][0-9]{9}" autoComplete="tel-national" placeholder="10-digit mobile" /></label>
    </div>
   </>}
   {error&&<p role="alert" className="text-sm text-red-700">{error}</p>}
   <button className="btn-book-hero" type="submit">{expanded?<><WhatsAppIcon/> Request Booking on WhatsApp</>:'Continue to Book'}</button>
   {expanded&&<><div className="card-divider"><span>or reach us directly</span></div><a className="whatsapp-btn" href={whatsapp}><WhatsAppIcon/> Chat on WhatsApp</a><p className="mt-3 text-xs text-slate-500">Send your message in WhatsApp to request confirmation.</p></>}
  </form>
 </div>;
}
