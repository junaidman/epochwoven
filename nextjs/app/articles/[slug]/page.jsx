import {notFound} from 'next/navigation';
import {posts} from '../../../lib/posts';
import {origin,metadataFor} from '../../../lib/site';
import {renderMarkdown} from '../../../lib/markdown';
import Share from '../../../components/Share';
export const dynamicParams=false;
export function generateStaticParams(){return posts.length?posts.map(p=>({slug:p.slug})):[{slug:'__empty'}]}
export async function generateMetadata({params}){const {slug}=await params;const p=posts.find(p=>p.slug===slug);if(!p)return {};return metadataFor(p.title+' | Epochwoven',p.desc,'/articles/'+p.slug,true,p.cat,p.thumbnail,p.date,p.author);}
export default async function Article({params}){const {slug}=await params;const p=posts.find(p=>p.slug===slug);if(!p)notFound();const data={'@context':'https://schema.org','@type':'Article',headline:p.title,description:p.desc,articleSection:p.cat,datePublished:p.date,mainEntityOfPage:origin+'/articles/'+p.slug,image:[p.thumbnail],author:{'@type':'Person',name:p.author},publisher:{'@type':'Organization',name:'Epochwoven'}};return <main className="article"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/><a className="back" href="/#archive">← Back to the archive</a><div className="eyebrow">{p.cat} / {p.date}</div><h1>{p.title}</h1><p className="desc">{p.desc}</p><p className="meta">By {p.author} · {p.readingTime} min read</p><Share post={p}/><img className="article-cover" src={p.thumbnail} alt=""/><article className="markdown" dangerouslySetInnerHTML={{__html:renderMarkdown(p.body)}}/><aside className="source-note">Using this article in your video? You are welcome to cite Epochwoven. <a href="/terms/">Read our attribution policy →</a></aside></main>;}
