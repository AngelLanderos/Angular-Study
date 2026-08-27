export interface Passenger {
    name: string,
    children?: string[]
};

const passenger1: Passenger = {
    name: 'Angel'
};

const passenger2: Passenger = {
    name: 'Benjamin',
    children: ['Laura', 'Lupita']
};

const printChilder = (passenger: Passenger) => {
    // const howManyChildren = passenger.children?.length || 0;
    const howManyChildren = passenger.children!.length; //Not null asention operator

    console.log(passenger.name, howManyChildren);
};

printChilder(passenger2);