export class Person {

    constructor( public name?: string, 
                public age?: number
     )
    {};
}

// export class Hero extends Person {

//     constructor(
//         public RealName: string,
//         public alterEgo: string,
//         name: string, 
//         age: number
//     ){
//         super(name,age);
//     }
// }

//Priorizar composicion sobre herencia
export class Hero {
    
    constructor(
                public RealName: string,
                public alterEgo: string,
                public Person: Person
            ){
                
            } 
}




const person = new Person('Tony',45)
const ironman = new Hero('Tony','Ironman', person); 