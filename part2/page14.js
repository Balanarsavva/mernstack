const stock=[
    {
        name:"wipro",
        lastprice:200,
        currprice:250,
    }
    {
        name:"deloite",
        lastprice:100,
        currprice:150,
    }
];
function calc(obj){
    console.log(stock.lastprice)
    stock.growth=stock.currprice-stock.lastprice
    stock.per=(stack.growth*100)/stock.lastprice
    console.log(obj)
} 
console.log(calc(stock[0]))
console.log(calc(stock[1]))
