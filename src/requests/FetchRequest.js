class FetchRequest {
    constructor(baseURL) {
        this._baseUrl = baseURL;
    }
    async get(endpoint) {
        const response = await fetch(`${this._baseUrl}${endpoint}`);
        const data = await response.json();
        return data;
    }
}

export default FetchRequest;