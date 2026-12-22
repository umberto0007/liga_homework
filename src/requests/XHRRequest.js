class XHRRequest {

    get(url) {
        return new Promise((resolve, reject) => {

            const xhr = new XMLHttpRequest();

            xhr.open('GET', url, true);

            xhr.onload = () => {
                const response = JSON.parse(xhr.responseText);
                resolve(response);
            }

            xhr.send();
        })
    }
}

export default XHRRequest;