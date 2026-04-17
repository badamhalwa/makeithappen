const http = require('http');

console.log('Attempting to bind to port 3001...');
try {
    const server = http.createServer((req, res) => {
        res.writeHead(200);
        res.end('ok');
    });

    server.listen(3001, '0.0.0.0', () => {
        console.log('SUCCESS: Tiny test works! Node is listening on 3001.');
    });

    server.on('error', (err) => {
        console.error('FAILURE: Server error:', err);
    });
} catch (e) {
    console.error('CRITICAL FAILURE:', e);
}
