// let a=2,b=3;
// [a,b]=[b,a];
// console.log(a,b);

let n=5;
let pattern="";
for (let i=1;i<=n;i++){
    let space=" ".repeat(n-i)
    let star="*".repeat(2*i-1);
    pattern += space + star + "\n";
}
// for (let i=n-1;i>=1;i--){
//     let space=" ".repeat(n-i)
//     let star="*".repeat(2*i-1);
//     pattern += space + star + "\n";
// }
console.log(pattern)