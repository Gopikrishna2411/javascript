let cars = ['BMW', 'Volvo', 'Saab', 'Ford'];
console.log(cars);
cars.push('Audi');
console.log(cars[1]);
cars[1] = 'Mercedes';
console.log(cars);
let x = cars.length;
console.log(x);


let i;
for (i in cars){
    console.log(cars[i]);
}

cars.push ('Toyota');
for (i of cars){
    console.log(i);
}