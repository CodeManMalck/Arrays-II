// Write your code below
var words = ["hello", "world", "foo", "bar"]

function findElement(words,word) {

/*
The below code block is a 'for loop' to check 
whether or not a word is within a given array
*/
 
    for (let i = 0; i < words.length; i++) {
        
        if (words[i] === word) {
            
            return true; 
        
        } 

    }

/*
If the element is not found from running the above for loop,
then it will return false as shown below.
*/    
    
    return false;

}

console.log(findElement(words,"hello"))
