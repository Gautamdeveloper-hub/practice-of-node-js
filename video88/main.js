// node.js server code
// const { createServer } = require('node:http');

// const hostname = '127.0.0.1';
// const port = 3000;

// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/html');
//   res.end(`
//     <html>
//       <head>
//         <title>My First Node.js Server</title>
//       </head>
//       <body>
//       <h2> hey ,Gautam</h2>
//         <h1>Hello, World!</h1>
//         <h1>Hello, World!</h1>
//         <p>This is my first Node.js server.</p>
//         <span> gautam Enjoy with  your coding skills!</span>
//       </body>
//     </html>
//   `);
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });



// express server code
const express = require('express')
const app = express()
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World! gautam here')
})

app.get('/home', (req, res) => {
  res.send('Hello World! gautam here')
})

app.get('/about', (req, res) => {
  res.send('about me ')
})

app.get('/contact/:slug', (req, res) => {
    // console.log(req.params) // output Hello ${req.params.slug} contact me
  res.send('Hello ${req.params.slug} contact me ') 
})
app.get('/contact', (req, res) => {
  res.send('contact me ')
})
app.get('/blog', (req, res) => {
  res.send('Hello blog')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

