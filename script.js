const base = 24;
const height = 60;
const weight = 200;
const length = 10;
const breadth = 15;
const radius = 17;
const pie = 22/7;
const D1 = 20375
const D2 = 35193
const trapezium_a = 64


// Area of triangle
const area_of_triangle = (1/2) * base * height;
console.log(area_of_triangle);

// Area of square
const area_of_square = length ** 2;
console.log(area_of_square + 'cm²');

// Area of circle
const area_of_circle = (pie * (radius ** 2)).toFixed(3);
console.log(area_of_circle);
 
// Area of a quadilateral
const area_of_rectangle = length * breadth;
console.log(area_of_rectangle);

// Area of a rhombus
const area_of_rhombus = (D1 * D2) / 2;
console.log(area_of_rhombus);

// Area of a trapezium
const area_of_trapezium = 1/2 * (trapezium_a + base) * height;
console.log(area_of_trapezium);

// Area of parallelogram
const area_of_parallelogram = base * height;
console.log(area_of_parallelogram);

//  Body / Mass Index
const BMI = (weight) / (height ** 2);
console.log(BMI);