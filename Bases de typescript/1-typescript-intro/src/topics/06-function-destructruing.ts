export interface Product {
    price: number;
    description: string
};

interface taxCalculationOptions {
    tax: number;
    products: Product[]
};

const phone: Product = {
    price: 150,
    description: 'Redmi Note 11'
};


const tablet: Product = {
    price: 250,
    description: 'IAir 25'
}

const shoppingCart = [phone, tablet];

const Tax = .15;

function calculateTaxes(options: taxCalculationOptions): [number,number] {
    const {products, tax} = options;
    
    let total = 0;
    
    products.forEach(({price}) => {
        total += price;
    });

    return [total, total * tax]

};

const [Total, totalTax] = calculateTaxes({
    products: shoppingCart,
    tax: Tax
});

console.log('Total:', Total);
console.log('Tax:', totalTax);