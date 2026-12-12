/*let num = [1, 4, -2, 3, 9, 5,-4];
let max = num[0];
let sum = 0;
let start = 0;
let end = 0;
let tempStart = 0;

for (let i = 0; i < num.length; i++) {
    sum = sum + num[i];
    if (sum > max) {
        max = sum;
        start = tempStart;
        end = i;
    }
    if (max < 0) {
        max = 0;
        tempStart = i + 1;
    }

}
let result = num.slice(start, end + 1);
console.log("Підмасив: " + result);
console.log("Максимальна сума: " + max);*/

/*a = "99999999999999999999";
b = "12345678912345678912";
function sum (a, b) {
    return BigInt(a) + BigInt(b);
}
console.log(sum(a, b));*/

let A = [1, 2, 2, 3];
let B = [2, 2, 2];
function difference(A, B) {
    let result = Array.from(A);
    B.forEach((item) => {
        let index = result.indexOf(item);
        if (index !== -1) {
            result.splice(index, 1);
        }
    })
    return result;
}
console.log(difference(A, B));
