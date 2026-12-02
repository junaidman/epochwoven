import {privacy} from '../../lib/legal';
import {metadataFor} from '../../lib/site';
export const metadata=metadataFor('Privacy policy | Epochwoven','How Epochwoven handles website visitor information.','/privacy');
export default function LegalPage(){return <div dangerouslySetInnerHTML={{__html:privacy}}/>;}
