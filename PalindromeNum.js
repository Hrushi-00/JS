// const isPalindrome =function(x) {
// return x < 0 ? false : x === +x.toString().split("").reverse().join("")
// }
// isPalindrome(123);
// console.log(isPalindrome(121));

// 121=>"121"=>["1","2","1"]=>["1","2","1"]=>"121"

let str="121";
function checkpale(){
    let opp= str.split("").reverse().join("");
    if (str===opp){
        return true;
    }
    else{
        return false;
    }
}
checkpale();
console.log(checkpale());