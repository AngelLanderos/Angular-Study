export function whatsMyType<T>(argument: T) : T {

    return argument;
};

let isString = whatsMyType<string>('Hola mundo');
let isNumber = whatsMyType(100);
let isArray = whatsMyType([1,2,3,4,5]);

console.log(isString.split(' '));
console.log(isNumber.toFixed());
console.log(isArray.join('-'));


