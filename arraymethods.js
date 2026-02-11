let even = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20];
console.log(even);
// even.forEach(function (value, index, ) {
//     console.log('the value is ' + value + ' the index is ' + index );
// });
even.pop();
console.log(even);

even.shift();
console.log(even);

even.push(22);
console.log(even);

even.unshift(0);
console.log(even);

// even.splice(2, 0, 3);
// console.log(even);

delete even[0];
console.log(even);

even[0] = 23426;
console.log(even);

even.splice(0,4);
console.log(even);

even.splice(1,0,200,300,400);
console.log(even);

let bignumbers = even.slice(1,4);
console.log(bignumbers);
console.log(even);

let odd = [1, 3, 5, 7, 9];
let prime = [1,3,5,7,11,13,17,19,23,29,31];
let numbers = even.concat(odd,prime);
console.log(numbers);

