class Animal{
    constructor(name){
        this.name =name ;
        console.log("create a object....")
    }

    eats(){
        console.log("khadai xu");
        
    }
    jumps(){
        console.log("ufaridai xu xu");
        
    }
    
    run(){
        console.log("kudai xu")
    }
}
    class Lion extends Animal{
        constructor(name ){
            super(name)
            console.log("Object is create that is lion...");  
        }
        eats(){
            // super.eats()
            console.log("shera can eats meat")
        }
    
    }


let a = new Animal("funny");
console.log(a);
let l = new Lion ("shera");
console.log(l);

// class Person{
//     constructor( Name= "gautam", city="ktm"){
//         this.Name=Name;
//         this.city=city;
//     }
//     introduce(){
//         console.log(`Hey, this  is a ${this.Name} from ${this.city}`)
     
//     }
// }
//     class Student extends Person {
//         constructor(  Name="gautam", city="ktm",   fatherName= "anuraj"  ){
//             super(Name,city)
//             this.fatherName=fatherName;
// {
//     console.log(`${this.Name} father name is ${this.fatherName}`)
//    }
//         }

//     }

// let person = new Person();
// // console.log(person)
// person.introduce();
// const student = new Student()
// student.fatherName();

