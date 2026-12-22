class HackerNewsController {
    constructor(request) {
        this.request = request;
    }

    getTopStories() {
        return this.request.get('topstories.json');
    }

    getNewStories() {
        return this.request.get('newstories.json');
    }

    getItem(id) {
        return this.request.get(`item/${id}.json`);
    }

    getUser(id) {
        return this.request.get(`user/${id}.json`);
    }
}

export default HackerNewsController;