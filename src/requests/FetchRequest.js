class FetchRequest {

    async get(url) {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    }
}

export default FetchRequest;