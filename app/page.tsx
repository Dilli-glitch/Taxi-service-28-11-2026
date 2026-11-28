import GoldenHero from '../components/GoldenHero';
import {LatestBlog} from '../components/BlogCards';
import {metadata as makeMetadata} from '../lib/site';
import {Fleet,PondyGallery,StructuredData,CoastalRoute,WhyPondy,TravellerReviews,CoastalCTA} from '../components/Sections';
import RouteDirectory from '../components/RouteDirectory';
export const metadata=makeMetadata('Chennai Outstation & Drop Taxi Service','Book one-way and round-trip taxis between Chennai, Pondicherry and major Tamil Nadu cities.');
export default function Home(){return <main><StructuredData/><GoldenHero/><div className="route-bar"><div className="pondy-container route-bar-inner">{[['One Way','Drop Taxi'],['Round Trip','Return Journey'],['4 Options','Vehicle Types'],['45 Cities','Destinations']].map(([a,b])=><div key={a} className="route-stat"><div className="route-stat-num">{a}</div><div className="route-stat-label">{b}</div></div>)}</div></div><Fleet/><PondyGallery/><CoastalRoute/><RouteDirectory/><WhyPondy/><TravellerReviews/><LatestBlog/><CoastalCTA/></main>}
