import Archive from '../../components/Archive';
import {posts} from '../../lib/posts';
import {metadataFor} from '../../lib/site';
export const metadata=metadataFor('Blog | Epochwoven','Explore the archive.','/blog');
export default function Blog(){return <main><Archive posts={posts}/></main>}
