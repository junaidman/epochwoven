export const origin='https://epochwoven.mohammadjunaidratherpaymentgat.workers.dev';
export const siteName='Epochwoven';
export const siteDescription='An independent documentary journal exploring history, science and human stories.';
export function metadataFor(title,description,path='/',article=false,section,thumbnail,date,author){const url=origin+path,image=thumbnail||origin+'/header-logo.webp';return {title,description,alternates:{canonical:url},openGraph:{title,description,url,siteName,type:article?'article':'website',...(section?{section}:{}),...(date?{publishedTime:date}:{}),images:[{url:image,alt:title}]},twitter:{card:article?'summary_large_image':'summary',title,description,images:[image]},...(author?{authors:[{name:author}]}:{})}}
