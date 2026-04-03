let a = 120777;
let total = 0;
let length = a.toString().length

for (let  i= 0;  i< length; i++) {
    let mod = a % 10;
    console.log(mod);
    total = total + mod;
    a = a/=10;
    
}
console.log(total);

