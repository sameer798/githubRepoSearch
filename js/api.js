const BASE_URL =  "https://api.github.com/search/repositories";

export async function fetchRepo(query, page = 1) {
    try {
        const res = await fetch(`${BASE_URL}?q=${query}&page=${page}&per_page=10`);
        if(!res.ok){
            throw new Error("API error");
        }

        return await res.json()

    } catch (error) {
        console.log(error)
    }
}