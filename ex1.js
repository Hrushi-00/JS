// let a=[1,2,3]
// let b=[4,5,6]
// let c=[...a,...b]
// console.log(c);

// console.log(a);
// var a=10

// const number=[1,2,3,4,5]
// const num=number.splice(1,3)
// console.log(num);
// console.log(number);


// const number=[1,2,3,4,5]
// const num=number.slice(1,4);
// console.log(num);
// console.log(number);

// const number=[1,2,3,4,5]
// const num=number.filter(  number=> number>2  )
//     console.log(num);
// console.log(number);

//     const name = "rushi";
// const reverse = name.split("").reverse().join("");
// console.log(reverse);

// let a=10;
// let b=20;
// [a,b]=[b,a]
// console.log(a,b);

// const number=[,,,]
// console.log(number.length);

// const arr=[1,2,3,1,3,4]
// const newArr=arr.map((item)=>item*2)
// console.log(newArr);



// const arr=[1,2,3,1,3,4]
// let newArr=new Set(arr)
// console.log(newArr);

// const arr=[1,2,3,1,3,4]
// const newArr=arr.filter((item)=>item>2)
// console.log(newArr);
// console.log(arr);


// const arr=[1,2,3,1,3,4]
// const newArr=arr.map((item)=>item*2)
// console.log(newArr);
// console.log(arr);



// function outer() {
//   let count = 0; // outer function variable

//   function inner() {
//     count++;  // inner function "remembers" count
//     console.log(count);
//   }

//   return inner;
// }

// const counter = outer(); 
// counter(); // 1
// counter(); // 2
// counter(); // 3

// let a=2;
// let b=3;

// [a,b]=[b,a]
// console.log(a,b);

// let str=" i am rushi"
// let revetce=str.split(" ").reverse().join(" ")
// console.log(revetce);



// let num =[1,2,3,4,5]
// let newNum=num.map((item)=>item*2)



// console.log(newNum);


var createCounter = function(n) {
    
    return function() {
        return n++;
    };
    
};
const counter = createCounter(5);
console.log(counter());
console.log(counter());
console.log(counter());