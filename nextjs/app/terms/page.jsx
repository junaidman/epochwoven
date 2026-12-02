import {terms} from '../../lib/legal';
import {metadataFor} from '../../lib/site';
export const metadata=metadataFor('Terms of use | Epochwoven','Article reuse and attribution terms for Epochwoven.','/terms');
export default function LegalPage(){return <div dangerouslySetInnerHTML={{__html:terms}}/>;}
