// const removeDupkicat =array=>[...new Set(array)]
// const arr=[1,2,2,3,1,3,4]
// console.log(removeDupkicat(arr));

nums = [1,1,2,2]
const removeDuplicates = function(nums) {
    let i=0;
    for (j=1;j<nums.length;j++){
        if(nums[i]!==nums[j]){
            i++;
            nums[i]=nums[j];
        }
    }
    return i+1;
}
console.log(removeDuplicates(nums));







