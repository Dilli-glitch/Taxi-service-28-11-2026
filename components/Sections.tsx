import ContactButtons, {PhoneIcon, WhatsAppIcon} from './ContactButtons';
import './fleet-original.css';
import {cityContent} from '../lib/city-content';
import Link from 'next/link';
import Booking from './Booking';
import {phone,phoneE164,tel,whatsapp,siteUrl,type getRoute} from '../lib/site';
type Route=NonNullable<ReturnType<typeof getRoute>>;
export function ContactActions(){return <div className="mt-6 flex flex-wrap gap-3"><a className="btn" href={tel}><PhoneIcon/> {phone}</a><a className="btn-dark" href={whatsapp}><WhatsAppIcon/> WhatsApp Booking</a></div>}
export function Hero({route}:{route?:Route}){return <section className={route?"hero":"hero white-taxi-hero"}>{route&&<div className="hero-bg" aria-hidden="true"><div className="sky-layer"/><div className="sun-layer"/><div className="horizon-bar"/><div className="ocean-layer"/><div className="waves-wrap"><div className="wave wave-1"/><div className="wave wave-2"/><div className="wave wave-3"/></div><div className="road-layer"/><div className="road-markings"/><div className="hero-overlay"/></div>}<div className="pondy-container"><div className="hero-content"><div className="hero-left"><div className="hero-badge"><span className="hero-badge-dot"/>{route?route.label:'Chennai · ECR · Tamil Nadu'}</div><h1 className="hero-h1">{route?<>{route.from.name} to <em>{route.to.name}</em><br/><span className="highlight">Taxi Service</span></>:<>Your journey.<br/><em>Your comfort.</em><br/><span className="highlight">Chennai Taxi Service</span></>}</h1><p className="hero-sub">{route?`Arrange your one-way or round-trip journey from ${route.from.name} to ${route.to.name} with PondyRide.`:'Chennai to Pondicherry and major Tamil Nadu city taxi services. Sedans, SUVs, Tempo Travellers and 30-seater buses for your next journey.'}</p><ContactButtons/><div className="hero-trust">{['One-way & round trips','Door-to-door pickup','Multiple vehicle options'].map(t=><span key={t} className="trust-item">✓ {t}</span>)}</div>{!route&&<figure className="hero-taxi-photo"><img src="/images/hero.png" alt="White Toyota Innova Crysta taxi outside an airport terminal" width={610} height={450} fetchPriority="high"/><figcaption>Airport transfers · One-way &amp; round trips</figcaption></figure>}</div><Booking key={route?.slug??'home'} origin={route?.from.name} destination={route?.to.name}/></div></div></section>}
export function Fleet({route}:{route?:Route}={}) { return (<section className="fleet-section" id="fleet">
<div className="fleet-container">
<div className="fleet-header">
<div className="eyebrow">Our Fleet</div>
<h2 className="section-title">Pick Your <em>Perfect Ride</em></h2>
<p className="section-sub">From solo travel to large group tours — we have the right vehicle for every journey.</p>
</div>
<div className="fleet-grid">
<div className="fleet-card">
<div className="fleet-card-image etios-bg">
<img alt="Toyota Etios" className="fleet-car-img" loading="lazy" src="/images/etios.png" />
<div className="fleet-badge badge-popular">Most Popular</div>
<div className="seats-badge">4 + 1 Seater</div>
</div>
<div className="fleet-body">
<div className="fleet-name">Toyota Etios</div>
<div className="fleet-type">Compact Sedan · Economy Comfort</div>

<div className="fleet-features">
<div className="fleet-feat"><div className="feat-check">✓</div>Full Air Conditioning</div>
<div className="fleet-feat"><div className="feat-check">✓</div>4 Passengers + Driver</div>
<div className="fleet-feat"><div className="feat-check">✓</div>Spacious Boot for Luggage</div>
<div className="fleet-feat"><div className="feat-check">✓</div>Live GPS Tracking</div>
<div className="fleet-feat"><div className="feat-check">✓</div>Verified, Licensed Driver</div>
</div>
<a className="fleet-book-btn ocean-btn" href={whatsapp + "?text=" + encodeURIComponent("Hi PondyRide, I would like to book Toyota Etios" + (route ? " for " + route.label : ""))}>Book Etios →</a>
</div>
</div>
<div className="fleet-card featured">
<div className="fleet-card-image innova-bg">
<img alt="Innova Crysta" className="fleet-car-img" loading="lazy" src="/images/Innova.png" />
<div className="fleet-badge badge-premium">Premium Choice</div>
<div className="seats-badge">7 + 1 Seater</div>
</div>
<div className="fleet-body">
<div className="fleet-name">Innova Crysta</div>
<div className="fleet-type">Premium MUV · Maximum Space</div>

<div className="fleet-features">
<div className="fleet-feat"><div className="feat-check">✓</div>Powerful AC with Rear Vents</div>
<div className="fleet-feat"><div className="feat-check">✓</div>7 Passengers + Driver</div>
<div className="fleet-feat"><div className="feat-check">✓</div>Generous Luggage Capacity</div>
<div className="fleet-feat"><div className="feat-check">✓</div>Live GPS Tracking</div>
<div className="fleet-feat"><div className="feat-check">✓</div>Premium Comfort Seating</div>
</div>
<a className="fleet-book-btn sunset-btn" href={whatsapp + "?text=" + encodeURIComponent("Hi PondyRide, I would like to book Innova Crysta" + (route ? " for " + route.label : ""))}>Book Innova Crysta →</a>
</div>
</div>
<div className="fleet-card featured-traveller">
<div className="fleet-card-image traveller-bg">
<img alt="Tempo Traveller" className="fleet-car-img" loading="lazy" src="/images/tempo.png" />
<div className="fleet-badge badge-traveller">Group Travel</div>
<div className="seats-badge">17 Seater</div>
</div>
<div className="fleet-body">
<div className="fleet-name">Tempo Traveller</div>
<div className="fleet-type">17-Seater · Group &amp; Family Trips</div>

<div className="fleet-features">
<div className="fleet-feat"><div className="feat-check green">✓</div>Up to 17 Passengers</div>
<div className="fleet-feat"><div className="feat-check green">✓</div>Full Air Conditioning</div>
<div className="fleet-feat"><div className="feat-check green">✓</div>Pushback Recliner Seats</div>
<div className="fleet-feat"><div className="feat-check green">✓</div>Luggage Carrier / Roof Rack</div>
<div className="fleet-feat"><div className="feat-check green">✓</div>Ideal for Family &amp; Group Tours</div>
</div>
<a className="fleet-book-btn green-btn" href={whatsapp + "?text=" + encodeURIComponent("Hi PondyRide, I would like to book Tempo Traveller" + (route ? " for " + route.label : ""))}>Book Tempo Traveller →</a>
</div>
</div>
<div className="fleet-card featured-bus">
<div className="fleet-card-image bus-bg">
<img alt="Mini Bus" className="fleet-car-img" loading="lazy" src="/images/sml.png" />
<div className="fleet-badge badge-group">Large Groups</div>
<div className="seats-badge">30 Seater</div>
</div>
<div className="fleet-body">
<div className="fleet-name">Mini Bus</div>
<div className="fleet-type">30-Seater · Corporate &amp; Tour Groups</div>


<div className="fleet-features">
<div className="fleet-feat"><div className="feat-check purple">✓</div>Up to 30 Passengers</div>
<div className="fleet-feat"><div className="feat-check purple">✓</div>Full Air Conditioning</div>
<div className="fleet-feat"><div className="feat-check purple">✓</div>Comfortable Cushion Seats</div>
<div className="fleet-feat"><div className="feat-check purple">✓</div>Large Luggage Bay</div>
<div className="fleet-feat"><div className="feat-check purple">✓</div>Ideal for Corporate &amp; Pilgrim Tours</div>
</div>
<a className="fleet-book-btn purple-btn" href={whatsapp + "?text=" + encodeURIComponent("Hi PondyRide, I would like to book Mini Bus" + (route ? " for " + route.label : ""))}>Book 30-Seater Bus →</a>
</div>
</div>
</div>
</div>
</section>); }
export function PondyGallery(){return <section className="gallery-section" id="gallery"><div className="pondy-container"><div className="gallery-header reveal"><div className="eyebrow">Destinations</div><h2 className="section-title">Pondicherry &amp; <em>Auroville</em></h2><p className="section-sub">From the golden sand of Rock Beach to the golden dome of Auroville's Matrimandir — every journey ends in wonder.</p></div><div className="gallery-grid reveal"><div className="gallery-item tall"><img src="/images/fronch.png" alt="French Quarter Pondicherry" style={{"width": "100%", "height": "100%", "objectFit": "cover"}} loading="lazy" /><div className="gallery-label"><div className="gl-name">🏛️ French Quarter</div><div className="gl-sub">Colonial streets &amp; bougainvillea</div></div></div><div className="gallery-item"><img src="/images/aurovil.png" alt="Matrimandir Auroville" style={{"width": "100%", "height": "100%", "objectFit": "cover"}} loading="lazy" /><div className="gallery-label"><div className="gl-name">🌟 Matrimandir, Auroville</div><div className="gl-sub">The golden soul of Auroville</div></div></div><div className="gallery-item"><img src="/images/mangro.png" alt="Auroville Forest" style={{"width": "100%", "height": "100%", "objectFit": "cover"}} loading="lazy" /><div className="gallery-label"><div className="gl-name">🌳 Auroville Forest</div><div className="gl-sub">50 years of reforestation</div></div></div><div className="gallery-item"><img src="/images/rock-beach.png" alt="Rock Beach Pondicherry" style={{"width": "100%", "height": "100%", "objectFit": "cover"}} loading="lazy" /><div className="gallery-label"><div className="gl-name">🏖️ Rock Beach, Pondicherry</div><div className="gl-sub">The iconic seafront promenade</div></div></div><div className="gallery-item"><img src="/images/light.png" alt="Pondicherry Lighthouse" style={{"width": "100%", "height": "100%", "objectFit": "cover"}} loading="lazy" /><div className="gallery-label"><div className="gl-name">🔦 Pondicherry Lighthouse</div><div className="gl-sub">Beacon over the Bay of Bengal</div></div></div></div><div style={{"textAlign": "center", "marginTop": "clamp(28px,6vw,44px)"}} className="reveal"><p style={{"color": "rgba(255,255,255,.55)", "fontSize": "clamp(0.88rem,2vw,0.98rem)", "marginBottom": "16px"}}>Ready to explore these places? We'll get you there comfortably.</p><a href="/chennai-to-pondicherry-taxi" className="btn-sunset" style={{"fontSize": "clamp(0.88rem,2.2vw,0.98rem)"}}>Book Your Ride to Pondicherry</a></div></div></section>}
export function RouteInfo({route:r}:{route:Route}) {
 const from=cityContent(r.from),to=cityContent(r.to);
 const local=r.from.slug==='chennai'?to:from;
 const questions=[
 [`Where can I arrange pickup in ${r.from.name}?`,`Share your exact address near ${r.from.area} or another location in ${r.from.name}. Confirm pickup availability with our team.`],
 [`Can I visit ${to.places[0]} during my ${r.label} journey?`,'Share your preferred stops before booking. Our team can confirm whether the itinerary is possible.'],
 [`Can I book a return taxi from ${r.to.name} to ${r.from.name}?`,'Yes, choose a round trip or open the reverse-route page to enquire about a separate return journey.'],
 [`How do I book a ${r.label} taxi?`,`Choose a vehicle and send your trip details using WhatsApp, or call ${phone}. Your booking is subject to confirmation.`]
 ];
 return <><section className="wrap section"><div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
 <article><p className="text-sm font-bold uppercase tracking-widest text-[#946000]">Your journey guide</p><h2 className="mt-3 text-3xl font-black">About the {r.label} taxi route</h2><p className="mt-4 leading-8 text-slate-600">{r.from.name} to {r.to.name} taxi enquiries can be arranged for one-way drops or return journeys. {local.purpose} are among the reasons travellers may plan this journey. Share your pickup time, luggage requirements and any planned stops with PondyRide before confirming your ride.</p><h3 className="mt-7 text-xl font-bold">About {r.from.name}</h3><p className="mt-3 leading-7 text-slate-600">{from.about}</p><h3 className="mt-7 text-xl font-bold">Discover {r.to.name}</h3><p className="mt-3 leading-7 text-slate-600">{to.about}</p></article>
 <aside className="rounded-2xl bg-navy p-6 text-white"><p className="text-sm font-bold text-gold">JOURNEY OVERVIEW</p><h3 className="mt-4 text-2xl font-black">{r.from.name} → {r.to.name}</h3><div className="mt-6 border-l-2 border-gold pl-4"><p className="text-sm text-gold">PICKUP</p><p className="mt-1 font-bold">{r.from.name}</p><p className="mt-2 text-sm text-slate-300">{r.from.area}</p><p className="mt-6 text-sm text-gold">DROP</p><p className="mt-1 font-bold">{r.to.name}</p><p className="mt-2 text-sm text-slate-300">{r.to.area}</p></div><Link className="btn mt-7 w-full" href={`/${r.to.slug}-to-${r.from.slug}-taxi`}>Book reverse route →</Link></aside></div></section>
 <section className="bg-slate-50"><div className="wrap section"><h2 className="text-3xl font-black">Places to explore in and around {r.to.name}</h2><p className="mt-3 text-slate-600">Plan your preferred destinations before arranging your taxi. Sightseeing stops and local access should be confirmed separately.</p><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{to.places.map((place,i)=><article key={place} className="tile"><span className="text-sm font-bold text-[#946000]">DESTINATION {String(i+1).padStart(2,'0')}</span><h3 className="mt-3 text-xl font-bold">{place}</h3><p className="mt-3 text-sm text-slate-600">Ask about including this stop in your itinerary.</p></article>)}</div></div></section>
 <section className="wrap section"><h2 className="text-3xl font-black">{r.label} taxi — frequently asked questions</h2>{questions.map(([q,a])=><details key={q} className="mt-3 rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-slate-600">{a}</p></details>)}<ContactActions/></section></>;
}
export function StructuredData({route}:{route?:Route}){const data={'@context':'https://schema.org','@type':'TaxiService',name:'PondyRide',serviceType:'Outstation taxi',provider:{'@type':'Organization',name:'PondyRide',telephone:phoneE164,...(siteUrl?{url:siteUrl}:{})},areaServed:route?[route.from.name,route.to.name]:['Chennai','Tamil Nadu','Puducherry']};return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>}

export function CoastalRoute(){return <section className="route-section" id="route"><div className="pondy-container"><div className="route-section-inner"><div className="route-visual reveal"><div className="route-cities"><div className="route-city"><div className="route-city-emoji">🏙️</div><div className="route-city-name">Chennai</div><div className="route-city-state">Tamil Nadu</div></div><div className="route-connector"><div className="route-km">~160 km</div><div className="route-line"></div></div><div className="route-city"><div className="route-city-emoji">🌊</div><div className="route-city-name">Pondy</div><div className="route-city-state">Union Territory</div></div></div><div className="route-stops"><div className="stop-card"><div className="stop-icon"></div><div className="stop-name">Mahabalipuram</div><div className="stop-km">~60 km</div></div><div className="stop-card"><div className="stop-icon"></div><div className="stop-name">Kovalam</div><div className="stop-km">~45 km</div></div><div className="stop-card"><div className="stop-icon"></div><div className="stop-name">Auroville</div><div className="stop-km">~155 km</div></div></div></div><div className="route-info-right reveal"><div className="eyebrow">Route Info</div><h2 className="section-title">The <em>Scenic</em> ECR Drive</h2><p className="section-sub">The East Coast Road (ECR) is one of India's most beautiful highways — a coastal ribbon running alongside the Bay of Bengal from Chennai to Pondicherry.</p><div className="route-points"><div className="route-point"><div className="rp-num">01</div><div><div className="rp-title">Ocean Views the Entire Way</div><div className="rp-desc">Travel along the East Coast Road past coastal towns and beach resorts. Views vary by road segment.</div></div></div><div className="route-point"><div className="rp-num">02</div><div><div className="rp-title">UNESCO Heritage Stopover</div><div className="rp-desc">Pass through Mahabalipuram — home to ancient rock-cut temples and the famous Shore Temple, just 60 km from Chennai.</div></div></div><div className="route-point"><div className="rp-num">03</div><div><div className="rp-title">Auroville &amp; French Quarter Arrival</div><div className="rp-desc">Visit Auroville's golden Matrimandir, then arrive in Pondicherry's charming French Quarter with colonial villas and a seafront promenade.</div></div></div></div></div></div></div></section>}

export function WhyPondy(){return <section className="why-section" id="why-us"><div className="pondy-container"><div className="why-header reveal"><div><div className="eyebrow">Why PondyRide</div><h2 className="section-title">Travel with <em>Peace of Mind</em></h2></div><p className="section-sub">We've obsessed over every detail of your journey — from the moment you book to the second we drop you off.</p></div><div className="why-grid"><div className="why-card reveal"><div className="why-icon-wrap">❄️</div><div className="why-title">Always Air Conditioned</div><div className="why-desc">Every vehicle is fully AC. Beat the South Indian heat from Chennai to Pondy in total comfort — sedans to 30-seater buses.</div></div><div className="why-card reveal"><div className="why-icon-wrap">📍</div><div className="why-title">Live GPS Tracking</div><div className="why-desc">All rides are GPS-tracked in real time. Share your trip link with family so they always know you're safe.</div></div><div className="why-card reveal"><div className="why-icon-wrap">💰</div><div className="why-title">Easy Booking</div><div className="why-desc">Share your journey details by phone or WhatsApp and confirm your booking with our team.</div></div><div className="why-card reveal"><div className="why-icon-wrap">🧑‍✈️</div><div className="why-title">Verified Drivers</div><div className="why-desc">Every driver is police-verified, licensed, and ECR-experienced. Professional, courteous, and punctual.</div></div><div className="why-card reveal"><div className="why-icon-wrap">👨‍👩‍👧‍👦</div><div className="why-title">All Group Sizes</div><div className="why-desc">From solo trips to 30-person tours — Etios, Innova, Tempo Traveller, and Mini Bus options for every group size.</div></div><div className="why-card reveal"><div className="why-icon-wrap">💬</div><div className="why-title">24/7 Support</div><div className="why-desc">Our team is reachable around the clock by call or WhatsApp for booking help, custom quotes, or any concern.</div></div></div></div></section>}

export function TravellerReviews(){return <section className="reviews-section" id="reviews"><div className="pondy-container"><div className="reveal" style={{"textAlign": "center"}}><div className="eyebrow" style={{"justifyContent": "center"}}>Traveller Reviews</div><h2 className="section-title">What Our Riders <em>Say</em></h2></div><div className="reviews-grid"><div className="review-card reveal"><div className="review-stars">★★★★★</div><p className="review-text">"Booked for a family trip from Chennai to Pondy. The Innova Crysta was spotless, driver was fantastic, and we arrived exactly on time. The ECR views were absolutely stunning!"</p><div className="review-author"><div className="review-avatar av-1">A</div><div><div className="review-name">Anitha Rajan</div><div className="review-from">Chennai → Pondicherry</div></div></div></div><div className="review-card reveal"><div className="review-stars">★★★★★</div><p className="review-text">"Booked the 17-seater Tempo Traveller for our office outing. Spacious, clean, great AC. Our 15-member team had a blast!"</p><div className="review-author"><div className="review-avatar av-2">K</div><div><div className="review-name">Karthik Menon</div><div className="review-from">Corporate Group Trip</div></div></div></div><div className="review-card reveal"><div className="review-stars">★★★★★</div><p className="review-text">"Easy WhatsApp booking for a 30-seater bus for our temple tour group. Driver was punctual, vehicle was clean, and the ride was smooth all the way on the ECR. Highly recommend!"</p><div className="review-author"><div className="review-avatar av-3">P</div><div><div className="review-name">Priya Chandran</div><div className="review-from">Temple Tour Group</div></div></div></div></div></div></section>}

export function CoastalCTA(){return <section className="cta-banner"><div className="pondy-container"><div className="cta-inner reveal"><div><h2 className="cta-h2">Ready for the <em>Coastal Drive?</em></h2><p className="cta-sub">Arrange your Chennai to Pondicherry or Tamil Nadu outstation cab. Contact our team to confirm vehicle availability and booking.</p></div><div className="cta-actions"><div><div style={{"fontSize": "0.68rem", "color": "rgba(255,255,255,.45)", "letterSpacing": "2px", "textTransform": "uppercase", "marginBottom": "4px"}}>Call / WhatsApp 24/7</div><div className="cta-phone">{phone}</div></div><a href={tel} className="btn-sunset" style={{"fontSize": "clamp(0.9rem,2.2vw,1rem)", "padding": "clamp(12px,2.5vw,14px) clamp(20px,4vw,30px)"}}><PhoneIcon/> Book Your Ride Now</a></div></div></div></section>}
