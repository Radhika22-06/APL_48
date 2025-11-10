// Import built-in modules
var http = require('http');
var fs = require('fs');
var url = require('url');

// Create a web server
http.createServer(function (req, res) {
  var q = url.parse(req.url, true);
  var filename = "." + (q.pathname === "/" ? "/index.html" : q.pathname);

  console.log("Request for " + filename + " received.");

  fs.readFile(filename, function (err, data) {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.write("<h2>404 Not Found</h2>");
      res.end();
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.write(data);
      res.end();
    }
  });
}).listen(8081);

console.log('✅ Server running at http://127.0.0.1:8081/');
