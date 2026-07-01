//merge the following objects using spread, you should override conflicting properties
const baseInfo = {
    id: 1,
    name: "laptop",
    price: 10000,
};
const discountInfo = {
    price : 799,
    onSale: true,
};
const product = {
    ...baseInfo, ...discountInfo
};
        

console.log(product);

// create a function that accepts any number of prices and returns their sum.

function calculateTotal(...prices){
    let total = 0;
    for (const price of prices){
        total += price;
    }
    return total;
}
console.log(calculateTotal(20,30,40,50,40,50,80));