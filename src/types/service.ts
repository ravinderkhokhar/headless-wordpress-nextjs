export interface Service{
    title: string;
    slug: string;
    excerpt?: string;
    content?: string;
    serviceDetails:{
        price: string;
        shortDescription:string;
        deliveryTime:string;
    };
}


