class Controller {
    constructor(request) {
        this.request = request;
    }

    get(url) {
        return this.request.get(url);
    }
}

export default Controller;