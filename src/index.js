import {HACKER_BASE_URL} from "./config/api.js";
import HackerNewsController from "./HackerNewsController.js";
import FetchRequest from "./requests/FetchRequest.js";
import XHRRequest from "./requests/XHRRequest.js";

const fetchRequest = new FetchRequest(HACKER_BASE_URL);
const xhrRequest = new XHRRequest(HACKER_BASE_URL);
const controller1 = new HackerNewsController(fetchRequest);
const controller2 = new HackerNewsController(xhrRequest);

console.log(await controller1.getNewStories());
console.log(await controller2.getNewStories());
