import Link from "next/link";
import { fetchGraphQL } from "@/lib/graphql";
import { NEWS_QUERY } from "@/lib/queries";
import { News } from "@/types/news";

export default async function NewsPage() {
    const data = await fetchGraphQL(NEWS_QUERY);

   // const newsList: News[] = data.allNews.nodes;
    const newsList: News[] = data.newsItems?.nodes || [];
    if (!newsList.length) {
        return <p>No news available.</p>;
      }
      
    return (
        <main className="max-w-4xl mx-auto p-6 space-y-6">
            <h1 className="text-3xl font-bold">Latest News</h1> 
            <Link href="/">Back to Home page</Link>           
            {newsList.map((item)=>(
                <div key={item.slug} className="border p-4 rounded">
                    {item.newsDetails.breakingNews && (
                <span className="text-red-600 font-bold">🚨 Breaking</span>
            )}
            <h2 className="text-xl font-semibold">
                <Link href={`/news/${item.slug}`}>
                {item.title}
                </Link>
            </h2>
            <p className="text-gray-600">{item.newsDetails.subtitle}</p>       
                    </div>
                ))}
        </main>
    )
}