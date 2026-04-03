// TowSum.js
// Ques 4 Two Sum
// Given an array of integers nums and an integer target,
// return indices of the two numbers such that they add up to target.
// Input: nums = [2,7,11,15], target = 9
// Output: [0,1] (Because nums[0] + nums[1] == 9, we return [0, 1])
// Input: nums = [3, 2, 4], target = 6
// Output: [1, 2]
// const twoSum = function(nums, target) {
// for(let i=0; i< nums.length; i++){
//     for(let j =i + 1; j< nums.length;j++){
//         if(nums[i]+nums[j]===target)
//             return [i,j];
        
//     }
// }
// }
// console.log(twoSum([2, 7, 11, 15], 17));
// console.log(twoSum([3, 2, 4], 6));

const TowSum =function(num,target){
    for(let i=0;i<num.length;i++){
        for(let j=i+1;j<num.length;j++){
            if(num[i]+num[j]===target)
                return [i,j]
        }
    }
}
 console.log(TowSum([2, 7, 11, 15], 17));