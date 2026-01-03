import Link from "next/link";
import { fetchGraphQL } from "@/lib/graphql";
import { SERVICES_QUERY } from "@/lib/queries";
import { Service } from "@/types/service";

export default async function ServicePage() {
    const data = await fetchGraphQL(SERVICES_QUERY);
    const services: Service[] = data.services.nodes;

    return (
        <main className="max-w-3xl mx-auto p-6 space-y-4">
            <h1 className="text-3xl font-bold">Our Services</h1>
            <Link href="/">Back to Home page</Link>
            <ul className="space-y-3">
                {services.map((service)=>(
                   <li key={service.slug}>
                        <Link href={`/services/${service.slug}`} className="text-blue-600 underline">
                            {service.title}
                        </Link>
                        <div className='text-gray-600 my-2' dangerouslySetInnerHTML={{__html: service.excerpt ?? ""}} />
                        <p><strong>Price:</strong>{service.serviceDetails.price}</p>
                        <p><strong>Delivery:</strong>{service.serviceDetails.deliveryTime}</p>
                   </li> 
                ))}
            </ul>
        </main>
    );
}