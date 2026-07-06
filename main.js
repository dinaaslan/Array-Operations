// 1. Accessing Elements// 
var letColors =["red", "blue", "green", "yellow", "purple"];
//printing the first and last elements//
console.log(letColors[0], letColors[4]); 
//printing the element at the second position//
console.log(letColors[1]);
//update the third element to orage// 
letColors[2]="orange";
console.log(letColors);

//2. Traversing an Array// 
var letNumbers =[10, 20, 30, 40, 50];
//print each element using a for loop// 
for (let i=0; i< letNumbers.length; i++){
    console.log(letNumbers[i]);
}
//for loop that prints the elements in reverse order//
for (let i = letNumbers.length - 1; i >= 0; i--){
    console.log(letNumbers[i]);
}

//3.Searching in an array//
var letNumber=[5,10, 15, 20, 25];
//searching for 25, if it exsits print "found at position x"//
//if it doesnt exist print "not found"//
let found= false; 
for(let i= 0; i < letNumber.length; i++){
    if(letNumber[i] === 25) {
        console.log("Found at position " + i);
        found = true;
        break;
    } 
} 
if(found === false) {
        console.log("Not Found");
    }

// 4. sorting an Array// 
var scores =[50, 20 , 70, 10, 40];
//Ascending order//
scores.sort((a,b) => a-b);
console.log(scores);
//Descending order//
scores.sort((a,b) => b-a);
console.log(scores);
//Alphabetical order//
var names=["Shatha", "Sara", "Lina", "Sami", "Dalia"];
names.sort(); 
console.log(names);

//5. Inserting Elements //
var animals =["dog", "cat", "rabbit"];
//adding at the end// 
animals.push("elephant");
//adding at the begenning// 
animals.unshift("lion");
//inserting between two elements//
animals.splice(2, 0, "tiger");
console.log(animals);

// 6. Deleting Elements// 
var fruits =["apple", "banana", "cherry", "date"];
//remove last element// 
fruits.pop(); 
console.log(fruits)
//remove first element//
fruits.shift();
console.log(fruits);
//remove banana// 
fruits.splice(0,1); 
console.log(fruits);

// 7. Combining Arrays// 
const array1=[1,2,3]; 
const array2=[4,5,6]; 
const array3 = array1.concat(array2); 
console.log(array3); 

// 8. Splitting an Array// 
var items =["a", "b", "c", "d", "e"];
const array1= items.slice (0,3);
const array2= items.slice (3);
console.log(array1);
console.log(array2);

//9. Filtering Elements// 
var numbers= [1 ,5 , 10 , 15 , 30 , 25, 30,];
//new array containing numbers greater than 15// 
var greaterThan15= numbers.filter(num =>  num >15);
console.log(greaterThan15); 

//10. Advanced // 
var num=[1,2,3,4,4,5]; 
//remove duplicate elements from array// 
var noDup=[]; 
for (let i=0; i<num.length; i++){
    if(!noDup.includes(num[i])) {
        noDup.push(num[i]);
    }
}
console.log(noDup);
//rotate array to the right by n position// 
var n=2; 
var rotate= num.slice(-n).concat(num.slice(0, -n));
console.log(rotate);

