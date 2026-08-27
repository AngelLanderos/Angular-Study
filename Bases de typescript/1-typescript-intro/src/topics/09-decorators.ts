//No es comun crear decoradores, solo usarlos
//
function classDecorator(
    constructor: any
){

}

@classDecorator
export class SuperClass {

    public myPropery: string = 'Abc123';

    print() {
        console.log('Hola mundo')
    }
};

console.log(SuperClass);

const myClass = new SuperClass();
console.log(myClass);
   