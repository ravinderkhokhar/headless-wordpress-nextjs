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

export const NEWS_QUERY=`
    query{
        newsItems {
            nodes{
                title
                slug
                excerpt
                content
                newsDetails{
                    subtitle
                    source
                    breakingNews
                    sourcelink
                }
            }
        }
    }
`;

 
export const NEWS_BY_SLUG_QUERY = `
    query NewsBySlug($slug: String!){
        newsBy(slug: $slug){
            title
            slug
            content
            featuredImage {
                node {
                sourceUrl
                }
            }
            newsDetails{
                subtitle
                breakingNews
                source
                sourcelink
            }
        }
    }
`;


