export const SERVICES_QUERY=`
    query {
        services {
            nodes {
                title
                slug
                excerpt
                serviceDetails{
                    price
                    shortDescription
                    deliveryTime
                }
            }
        }
    }
`;
export const SERVICE_BY_SLUG_QUERY = `
    query ServiceBySlug($slug: String!){
        serviceBy(slug:$slug){
            title
            slug
            content
            serviceDetails{
                price
                shortDescription
                deliveryTime
            }
        }
    }
`;


