import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'PucharyMedale | Nagrody i wyróżnienia',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="pl"><body>{children}</body></html>}