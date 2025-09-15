// import {a , b, c, d, e} from "./main.js"  // import form named exports in main.js file 
// import {f} from "./main.js"
// console.log(f);
// console.log(a,b,c,d,e);

// import gautam from "./main.js" // import from default export in main.js file
// console.log(gautam);

// const a = require("./gautam.js")
// console.log(a, __filename);
 
const http = require('http');

const hostname = '127.0.0.1';
const port =4000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>My gautam developer</title>
      </head>
      <body>
        <h1>Hello! hey</h1>
        <p>This is running on Node.js</p>
      </body>
    </html>
  `);
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});


