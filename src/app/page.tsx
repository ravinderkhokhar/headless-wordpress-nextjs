import Link from 'next/link';
export default async function HomePage() {
    return(
        <main className='space-y-6'>
            <h1 className='text-3xl font-bold mb-6'>Headless Wordpress Services</h1>
            <ul>
                <li><Link href={`/news`}>News</Link></li>
                <li><Link href={`/services`}>Services</Link></li>
            </ul>
        </main>
    );
}
