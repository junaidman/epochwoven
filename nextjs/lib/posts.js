import fs from 'node:fs';
import path from 'node:path';
import {parsePost} from './markdown.js';
const dir=path.resolve(process.cwd(),'../blog');
const seen=new Set();
export const posts=fs.readdirSync(dir).filter(n=>/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.md$/.test(n)).map(n=>{try{return parsePost(fs.readFileSync(path.join(dir,n),'utf8'))}catch(e){console.warn('Skipped',n,e.message);return null}}).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date)).filter(p=>!seen.has(p.slug)&&seen.add(p.slug));
