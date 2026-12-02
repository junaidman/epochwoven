import {notFound} from 'next/navigation';
import {posts} from '../../../lib/posts';
import {origin,metadataFor} from '../../../lib/site';
import Share from '../../../components/Share';
export const dynamicParams=false;
export function generateStaticParams(){return posts.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}){const {slug}=await params;const p=posts.find(p=>p.slug===slug);if(!p)return {};return metadataFor(p.title+' | Epochwoven',p.desc,'/articles/'+p.slug,true,p.cat);}
export default async function Article({params}){const {slug}=await params;const p=posts.find(p=>p.slug===slug);if(!p)notFound();const data={'@context':'https://schema.org','@type':'Article',headline:p.title,description:p.desc,articleSection:p.cat,mainEntityOfPage:origin+'/articles/'+p.slug,image:[origin+'/header-logo.webp'],author:{'@type':'Organization',name:'Epochwoven'},publisher:{'@type':'Organization',name:'Epochwoven'}};return <main className="article"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/><a className="back" href="/#archive">← Back to the archive</a><div className="eyebrow">{p.cat} / Sample essay</div><h1>{p.title}</h1><p className="desc">{p.desc}</p><Share post={p}/>{p.body.map((paragraph,i)=><p key={i}>{paragraph}</p>)}<aside className="source-note">Using this article in your video? You are welcome to cite Epochwoven. <a href="/terms/">Read our attribution policy →</a></aside></main>;}
