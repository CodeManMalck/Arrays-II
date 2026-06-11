// Write your code below
var words = ["hello", "world", "foo", "bar"];
var empty = [];
var wrongType = 123

function findElement(words, word){
    if (!Array.isArray(words)){
        throw new TypeError("words must be an array");
    }
    return words.includes(word);
}

console.log(findElement(words,"foo")); // true
console.log(findElement(words,"foossssss")); // false
console.log(findElement(empty,"foo")); // false
console.log(findElement(empty,"")); // false
console.log(findElement(wrongType,"foo")); // error