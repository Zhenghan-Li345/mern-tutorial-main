const http = require('http');
const path = require('path');
const fs = require('fs');
const url = require('url');
const crypto = require('crypto');


const users = [
    { id: 1, name: 'Brad Traversy' },
    { id: 2, name: 'John Doe' }
];


const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    
    
    if (parsedUrl.pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Welcome to Node.js Native Server!</h1><p>Try /about or /api/users</p>');
    } 
   
    else if (parsedUrl.pathname === '/about') {
        const filePath = path.join(__dirname, 'public', 'about.html');
        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Server Error');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(content);
            }
        });
    } 
    
    else if (parsedUrl.pathname === '/api/users' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(users));
    } 
    
    else if (parsedUrl.pathname === '/api/crypto') {
        
        const id = crypto.randomBytes(16).toString('hex');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Generated random hash token securely', token: id }));
    }
    
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});


const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
    console.log(`Native Node.js server is running on port ${PORT}`);
    console.log(`Test URLs:\n  http://localhost:${PORT}/\n  http://localhost:${PORT}/about\n  http://localhost:${PORT}/api/users\n  http://localhost:${PORT}/api/crypto`);
});