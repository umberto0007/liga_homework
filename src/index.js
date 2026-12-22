import Controller from "./Controller.js";
import FetchRequest from "./requests/FetchRequest.js";
import XHRRequest from "./requests/XHRRequest.js";


const fetchRequest = new FetchRequest();
const xhrRequest = new XHRRequest();
const controller1 = new Controller(fetchRequest);
const controller2 = new Controller(xhrRequest);

const url = 'https://hacker-news.firebaseio.com/v0/item/8863.json?print=pretty'

console.log(await controller1.get(url));
console.log(await controller2.get(url));
