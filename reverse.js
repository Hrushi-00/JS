arr=[1,2,3,4,5];
// Ques 1 - Reverse an Array
// function reverseArray(arr){
//     let left=0;
//     let right=arr.length-1;
//     while(left<right){
//         [arr[left],arr[right]]=[arr[right],arr[left]];
//         left++;
//         right--;
//     }
// }
// reverseArray(arr);
// console.log(arr.join(","));
function reverse(arr){
let left=0;
let right=arr.length-1
while(left<right){
    [arr[left],arr[right]=[arr[right],arr[left]]]
    left++;
    right--;
}
}