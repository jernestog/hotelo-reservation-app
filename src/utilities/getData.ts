
export const getData = async () => {
        const URL : string = "https://jernestog.github.io/host_api/hotels.json";
        const resp = await fetch(URL);
        return resp.json()
}