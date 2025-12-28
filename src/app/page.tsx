import {fetchGraphQL} from '@/lib/graphql';
import { SERVICES_QUERY } from '@/lib/queries';
import { Service } from '@/types/service';

export default async function HomePage() {
    const data = await fetchGraphQL(SERVICES_QUERY)
    const services:Service[] = data.services.nodes;    
    return(
        <main className='space-y-6'>
            <h1 className='text-3xl font-bold mb-6'>Headless Wordpress Services</h1>
            <div className='space-y-6'>
                {services.map((service:Service) =>(
                    <div key={service.slug} className='border p-4 rounded'>
                        <h2 className='text-xl font-semibold'>
                            {service.title}
                        </h2>
                        <div className='text-gray-600 my-2' dangerouslySetInnerHTML={{__html: service.excerpt}} />
                        <p><strong>Price:</strong>{service.serviceDetails.price}</p>
                        <p><strong>Delivery:</strong>{service.serviceDetails.deliveryTime}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}
