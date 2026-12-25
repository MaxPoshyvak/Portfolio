import type { Metadata } from 'next';
import RiverPage from '@/features/river/components/RiverPage';

// /projects, /skills and /contact are places on one page, so for search engines there is one address
export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function ContactPage() {
    return <RiverPage start="contact" />;
}
