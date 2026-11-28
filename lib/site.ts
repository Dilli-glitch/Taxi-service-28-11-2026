import { cities } from './cities';
export const phone = '+91 79046 35725';
export const phoneE164 = '+917904635725';
export const tel = `tel:${phoneE164}`;
export const whatsapp = `https://wa.me/${phoneE164.slice(1)}`;
export const siteUrl = process.env.SITE_URL?.replace(/\/$/, '') || '';
export const vehicles = [{name:'Toyota Etios',seats:'Sedan · 4 passengers'},{name:'Innova Crysta',seats:'SUV · 7 passengers'},{name:'Tempo Traveller',seats:'Group travel · 17-seater'},{name:'Mini Bus',seats:'Group travel · 30-seater'}];
export const routes = cities.slice(1).flatMap(city => [[cities[0],city],[city,cities[0]]].map(([from,to])=>({from,to,slug:`${from.slug}-to-${to.slug}-taxi`,label:`${from.name} to ${to.name}`})));
export const hubs = {'popular-cities':'Explore Tamil Nadu Taxi Routes','chennai-drop-taxi':'Book a Drop Taxi from Chennai','taxi-to-chennai':'Book a Drop Taxi to Chennai','vehicles':'Choose Your Taxi','about':'About PondyRide','contact':'Contact PondyRide'};
export const getRoute = (slug:string) => routes.find(r=>r.slug===slug);
export function metadata(title:string,description:string,path='') { return {title,description,robots:{index:!!siteUrl,follow:true},...(siteUrl?{alternates:{canonical:siteUrl+path}}:{}),openGraph:{title,description,type:'website' as const,...(siteUrl?{url:siteUrl+path}:{})}}; }
