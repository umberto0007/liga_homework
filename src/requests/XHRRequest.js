class XHRRequest {

    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    get(endpoint) {
        return new Promise((resolve, reject) => {

            const xhr = new XMLHttpRequest();

            xhr.open('GET', `${this.baseURL}${endpoint}`, true);

            xhr.onload = () => {
                const response = JSON.parse(xhr.responseText);
                resolve(response);
            }

            xhr.send();
        })
    }
}

export default XHRRequest;