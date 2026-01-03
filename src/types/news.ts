export interface News{
    title:string;
    slug: string;
    excerpt?: string;
    content?: string;
    featuredImage?: {
        node?: {
          sourceUrl?: string;
        };
      };
    newsDetails:{
        subtitle: string;
        breakingNews:boolean;
        source:string;
        sourcelink:string;
    };

}