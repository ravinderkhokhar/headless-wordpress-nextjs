import Link from "next/link";
import {fetchGraphQL} from '@/lib/graphql';
import { NEWS_BY_SLUG_QUERY, NEWS_QUERY } from '@/lib/queries';
import { News } from '@/types/news';
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";
type Props = {
    params: Promise<{
        slug: string;
      }>;
};

export async function generateStaticParams(){
    const data = await fetchGraphQL(NEWS_QUERY);
    return data.newsItems.nodes.map((news:{slug:string})=>({
        slug:news.slug,
    }));
}

export async function generateMetadata({
    params,
}:{
    params:Promise<{slug:string}>;
}) {
    const{slug} = await params;
    const data = await fetchGraphQL(NEWS_BY_SLUG_QUERY,{
        slug,
    });
    const news: News = data.newsBy;
    const ogImage =
    news.featuredImage?.node?.sourceUrl ||
    "/2026/01/hero-chicago.png";
    return {
        title: news.title,
        description: news.excerpt ?? news.newsDetails.subtitle,
        openGraph: {
            title: news.title,
            description: news.excerpt ?? news.newsDetails.subtitle,
            type: "article",
        },
        images: [
            {
              url: ogImage,
              width: 1200,
              height: 630,
            },
          ],
    };
}
export default async function NewsDetailPage({params}:Props) {
    const {slug} = await params;
    const data = await fetchGraphQL(NEWS_BY_SLUG_QUERY,{
        slug,
    });
    const news: News = data.newsBy;
    if (!news) {
        //return <div className="p-6">News not found</div>;
        notFound();
      }
    return (
        <main className="max-w-3xl mx-auto p-6 space-y-4">
          <div><Link href={`/news`} className="text-blue-600 underline">Back To News</Link></div>
        {news.newsDetails.breakingNews && (
          <span className="text-red-600 font-bold">🚨 Breaking News</span>
        )}
  
        <h1 className="text-3xl font-bold">{news.title}</h1>
  
        <p className="text-gray-500">{news.newsDetails.subtitle}</p>
  
        <article
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: news.content ?? "" }}
        />
  
        <div className="border-t pt-4 text-sm text-gray-600">
          <strong>Source:</strong>{" "}
          <a
            href={news.newsDetails.sourcelink}
            target="_blank"
            className="text-blue-600 underline"
          >
            {news.newsDetails.source}
          </a>
        </div>
      </main>
    );
}

