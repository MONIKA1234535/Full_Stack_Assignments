const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Set the response header
    res.setHeader('Content-Type', 'text/html');

    // Routing Logic
    if (req.url === '/' || req.url === '/home') {
        res.statusCode = 200;
        res.end('<h1>Welcome to the Home Page!</h1><p>Server is running smoothly.</p>');
    } 
    else if (req.url === '/about') {
        res.statusCode = 200;
        res.end('<h1>About Us</h1><p>This is a simple Node.js "Hello Server" assignment.</p>');
    } 
    else if (req.url === '/contact') {
        res.statusCode = 200;
        res.end('<h1>Contact Page</h1><p>Email us at: support@helloserver.com</p>');
    } 
    else {
        // Handle 404 - Not Found
        res.statusCode = 404;
        res.end('<h1>404 Not Found</h1><p>The route you are looking for does not exist.</p>');
    }
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server is successfully running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server');
});