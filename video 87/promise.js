import fs from 'fs/promises';
let a= await fs.readFile('fautam2.txt');
console.log( a.toString());

let b = await fs.appendFile("fautam.txt", "\n \n hello gautam is  here");
console.log(b);
