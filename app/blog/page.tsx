import Link from 'next/link';
import {metadata as makeMetadata} from '../../lib/site';
import {BlogCards} from '../../components/BlogCards';
export const metadata=makeMetadata('Tamil Nadu Taxi Travel Blog & Outstation Guides','Explore Chennai to Pondicherry travel guides, Tamil Nadu taxi booking tips and family road trip advice.','/blog');
export default function Blog(){return <main><section className="blog-hero"><div className="pondy-container"><nav aria-label="Breadcrumb"><Link href="/">Home</Link> / Blog</nav><span className="eyebrow">PondyRide Travel Journal</span><h1 className="section-title">Every journey <em>starts here.</em></h1><p>Explore coastal escapes, city travel guides and practical tips for booking your next outstation taxi.</p></div></section><section className="blog-section"><div className="pondy-container"><h2 className="section-title blog-list-title">Latest <em>travel guides</em></h2><BlogCards/></div></section></main>}
