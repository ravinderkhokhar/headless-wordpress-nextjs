import Link from "next/link";
import {fetchGraphQL} from '@/lib/graphql';
import { SERVICE_BY_SLUG_QUERY, SERVICES_QUERY } from '@/lib/queries';
import { Service } from '@/types/service';
type Props = {
    params: Promise<{
        slug: string;
      }>;
};

export async function generateStaticParams(){
    const data = await fetchGraphQL(SERVICES_QUERY);
    return data.services.nodes.map((service:{slug:string})=>({
        slug:service.slug,
    }));
}

export async function generateMetadata({
    params,
}:{
    params:Promise<{slug:string}>;
}) {
    const{slug} = await params;
    const data = await fetchGraphQL(SERVICE_BY_SLUG_QUERY,{
        slug,
    });
    const service = data.serviceBy;
    return {
        title: service.title,
        description: service.serviceDetails.shortDescription || service.title,
    };
}
export default async function ServicePage({params}:Props) {
    const {slug} = await params;
    const data = await fetchGraphQL(SERVICE_BY_SLUG_QUERY,{
        slug,
    });
    const service: Service = data.serviceBy;
    return (
        <main className='max-w-3xl mx-auto p-6 space-y-4'>
            <Link href={`/services`}>Back to Services</Link>
            <h1 className='text-3xl font-bold'>{service.title}</h1>
            <div className='text-gray-700' dangerouslySetInnerHTML={{__html: service.content ?? ""}} />
            <div className='border-t pt-4 space-y-2'><p><strong>Price:</strong>{service.serviceDetails.price}</p>
                <p><strong>Delivery:</strong>{service.serviceDetails.deliveryTime}</p>
            </div>
        </main>
    );
}

/*export default async function ServicePage({params}:Props){
    const {slug} = await params;
    const data = await fetchGraphQL(SERVICE_BY_SLUG_QUERY,{
        slug,
    });
    const service:Service= data.serviceBy;
    return(
        <main>
            <h1>{service.title}</h1>
        </main>
    );
}*/