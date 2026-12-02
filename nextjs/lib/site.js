export const origin = 'https://epochwoven.mohammadjunaidratherpaymentgat.workers.dev';
export const siteName = 'Epochwoven';
export const siteDescription = 'An independent documentary journal exploring history, science and human stories.';
export function metadataFor(title, description, path='/', article=false, section) {
 const url = origin + path;
 const image = origin + '/header-logo.webp';
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,siteName,type:article?'article':'website',...(section?{section}:{}),images:[{url:image,alt:'Epochwoven emblem'}]},twitter:{card:'summary',title,description,images:[image]}};
}
