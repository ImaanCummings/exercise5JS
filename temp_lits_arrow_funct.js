let text = `
    This is 
    a multiline
    string
    using
    template 
    literals
    `

console.log(text);


// TODO: Create a function that uses template literals for HTML generation

function person(name, age, gender) {
    return `
    <h1>${name}</h1>
    <h2>${age}</h2>
    <h3>${gender}</h3>
    `
}
console.log(person("Imaan", 19, "female"));
console.log(person("Susie", 15, "female"));
console.log(person("Bob", 21, "male"));




// TODO: Convert regular functions to arrow functions

function calculateTotal(a, b) {
    return a + b
}
 let addNumbers = (a, b) => a + b

console.log(calculateTotal(5, 5));
console.log(addNumbers(10,10));

// TODO: Use arrow functions with array methods

const users = [
    {id: 1, name: "John", age: 22 },
    {id: 2, name: "Bob", age: 24 },
    {id: 3, name: "Alice", age:26 },
    {id: 4, name: "Matt", age: 29 }
]

const usersAbove25 = users.filter((user) => user.age > 25)
console.log(usersAbove25);
