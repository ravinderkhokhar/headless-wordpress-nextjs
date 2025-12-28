export async function fetchGraphQL(
    query:string,
    variables: Record<string, any>={}
) {
    const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT!,{
        method:'POST',
        headers: {
            'Content-Type':'application/json',
        },
        body: JSON.stringify({
            query,
            variables,
        }),
        cache: 'no-store',
    });
    const json = await res.json();
    return json.data;
}