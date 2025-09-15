async function sleep() {
    return new   Promise ((resolve,reject)=>{
setTimeout(() => {
    resolve(45)
    
}, 1000);
    })
    
}
( async function main(){
let a = await sleep()
console.log(a)
let b = await sleep()
console.log(b)
let[a,b , ...rest] = [1,7,4,8,2]
console.log(a,b,rest)


})()

