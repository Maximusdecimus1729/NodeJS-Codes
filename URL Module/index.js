import { URL } from 'url';

const myURL = new URL('https://example.org:8000/path?name=JohnDoe#fragment');
// console.log(myURL.href); 
// console.log(myURL.origin); 
// console.log(myURL.protocol);
// console.log(myURL.host);
// console.log(myURL.hash);
// console.log(myURL.pathname);
console.log(myURL.search);