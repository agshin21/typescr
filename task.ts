//  Task 1: Create a type named "User" with fields:
// id (string), name (string), age (number), isAdmin (boolean)

let id: string = "Id"
let usrname: string = "name"
let age: number = 23
let isAdmin: boolean = true

//  Task 2: Create a function "greetUser" that takes a User 
// and returns a string like: "Hello, {name}!"


function greetUser(a: string): string{
    return "Hello {usrname}!"
}

let User = greetUser("Hello name")

//  Task 3: Create a type "Product" with 
// title (string), price (number), inStock (boolean)

type Product = {
  title: string;
  price: number;
  inStock: boolean;
};

const product1: Product = {
  title: "Laptop",
  price: 1200,
  inStock: true
};

const product2: Product = {
  title: "Mouse",
  price: 25,
  inStock: false
};

console.log(product1);
console.log(product2);

//  Task 4: Make a function "applyDiscount" that 
// takes price (number) and discount percentage (number)
// and returns the discounted price.

function applyDiscount(price: number, discount: number): number {
  return price - (price * discount / 100);
}


console.log(applyDiscount(100, 10));  
console.log(applyDiscount(250, 20));  
console.log(applyDiscount(50, 15));  

//  Task 5: Create an interface "Point" 
// with x and y both as numbers.

interface Point {
    x: number;
    y: number
}