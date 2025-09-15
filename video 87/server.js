const fs = require('fs');
console.log(fs);

console.log('starting server...');
// fs.writeFileSync('fautam.txt', 'Hello from Node.js');
fs.writeFile('fautam.txt', 'Hello from Node.js', () => {
    console.log('file written successfully');
});
fs.writeFile('fautam2.txt', ' gautam is good boy', () => {
    console.log('done');
});
 fs.readFile ('fautam2.txt', (error, data) => {

        console.log(error, data.toString());
    });
   
    fs.appendFile('fautam2.txt', ' This is gautam', (e,d) => {
        console.log('d');
    }) // append file

console.log('ending server...');


