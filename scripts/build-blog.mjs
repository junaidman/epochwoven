import { readdirSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
function safeUrl(v){try{const u=new URL(v);return /^https?:$/.test(u.protocol)?u.href:null}catch{return null}}
function parsePost(text){const m=text.replace(/^\uFEFF/,'').match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/);if(!m)throw Error('Missing JSON header');const j=JSON.parse(m[1]);if(j.draft===true)return null;for(const k of ['slug','title','description','date','category','thumbnail'])if(typeof j[k]!=='string'||!j[k].trim())throw Error('Missing '+k);if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(j.slug))throw Error('Invalid slug');if(!/^\d{4}-\d{2}-\d{2}$/.test(j.date)||isNaN(Date.parse(j.date)))throw Error('Invalid date');const thumbnail=safeUrl(j.thumbnail);if(!thumbnail)throw Error('Invalid thumbnail');return {slug:j.slug,title:j.title.slice(0,180),desc:j.description.slice(0,500),cat:j.category.slice(0,80),date:j.date,author:typeof j.author==='string'?j.author.slice(0,100):'Epochwoven',thumbnail,news:j.news===true,modified:typeof j.modified==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(j.modified)&&!isNaN(Date.parse(j.modified))?j.modified:undefined,imageWidth:Number.isInteger(j.imageWidth)&&j.imageWidth>0?j.imageWidth:undefined,imageHeight:Number.isInteger(j.imageHeight)&&j.imageHeight>0?j.imageHeight:undefined,tags:Array.isArray(j.tags)?j.tags.filter(t=>typeof t==='string').slice(0,15):[],body:m[2],readingTime:Math.max(1,Math.ceil(m[2].trim().split(/\s+/).length/220))}}
const dir = resolve(root, 'blog');
const files = readdirSync(dir, { withFileTypes: true })
  .filter(f => f.isFile() && /^[a-zA-Z0-9][a-zA-Z0-9._-]*\.md$/.test(f.name))
  .sort((a,b) => a.name.localeCompare(b.name));
const posts = [];
const slugs = new Set();
for (const file of files) {
  try {
    const raw = readFileSync(resolve(dir, file.name), 'utf8');
    if (raw.length > 500000) throw new Error('Article too large');
    const post = parsePost(raw);
    if (!post) continue;
    if (slugs.has(post.slug)) throw new Error('Duplicate slug: ' + post.slug);
    slugs.add(post.slug);
    posts.push(post);
  } catch (e) {
    throw new Error(file.name + ': ' + e.message);
  }
}
posts.sort((a,b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
const payload = JSON.stringify(posts);
const cacheVersion = createHash('sha256')
  .update(readFileSync(resolve(root, 'worker.js')))
  .update(readFileSync(fileURLToPath(import.meta.url)))
  .update(payload).digest('hex').slice(0, 24);
const target = resolve(root, 'generated/blog.js');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, 'export const posts = ' + payload + ';\nexport const cacheVersion = ' + JSON.stringify(cacheVersion) + ';\n');
console.log('Compiled ' + posts.length + ' published articles: ' + posts.map(p => p.slug).join(', '));
