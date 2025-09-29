import http from 'http';

//create our server

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/plain');
    res.write('Hello, World!');
    res.end();
});

//listening on port 8000
server.listen(8001, () => console.log('Server is running on port 8001'));