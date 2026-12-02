import CookieBanner from '../components/CookieBanner';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {origin,siteDescription,metadataFor} from '../lib/site';
export const metadata={metadataBase:new URL(origin),...metadataFor('Epochwoven — Stories across time',siteDescription),icons:{icon:'/favicon.jpg'}};
export default function RootLayout({children}){return <html lang="en"><body><div className="wrap"><Header/>{children}<Footer/><CookieBanner/></div></body></html>;}
