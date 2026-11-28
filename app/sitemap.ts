import {posts} from '../lib/blog';
import type {MetadataRoute} from 'next';
import {siteUrl,routes,hubs} from '../lib/site';
export default function sitemap():MetadataRoute.Sitemap {return siteUrl?['','blog',...posts.map(p=>'blog/'+p.slug),...Object.keys(hubs),...routes.map(r=>r.slug)].map(slug=>({url:siteUrl+'/'+slug})):[];}
