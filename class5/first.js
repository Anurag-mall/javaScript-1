// let arr =[10,34,25,234,245,123,543,123];
// let num = arr.length;
// for(let i=0;i<=num;i++){
//     console.log(arr[i]);
// }

// // //for of
// for(let i of arr){
//     console.log(i);
// }

// let cities =["agra","goa","jammu","delhi"]
// for(let city of cities){
//     console.log(city.toLocaleUpperCase());
// }

//average marks;

// let mark=[85,97,44,37,76,60];
// let sum=0;
// for(let val of mark){
//     sum+=val;
// }
// let avg =sum/mark.length;
// console.log(`avg mark of the class = ${avg}`);

// let items = [250,645,300,900,50];
// let i = 0;
// for(let val of items){
//     let offer = val/10;
//     items[i] =items[i]-offer;
//     console.log(`value after offer = ${items[i]}`);
//     i++;
// }

// console.log(sum);

// for(let i=0; i<arr.length ;i++){
//     sum += arr[i];
// }
// console.log(sum);

// for(let i=0; i<arr.length ;i++){
//     sum += arr[i];
// }
// console.log(sum);

//  let foodItems =["potato","apple","litchi","tomato",];

//  console.log(foodItems);
//  let deletedItem=foodItems.pop();
//  console.log(foodItems.toString());
//  console.log("deleted",deletedItem);

// let mark =[23,45,23,55,77,35,56];
// console.log(mark.toString());

// let marvel =["thor","ironman","hulk","captain america","godzilla"];
// let dc_heroes =["superman","batman","spiderman"];
// let indian_heroes=["shaktiman","krish"];

// let result = marvel.concat(dc_heroes,indian_heroes);

// console.log(result);

let marvel_heroes =["thor","spiderman","ironman"];

let val = marvel_heroes.shift("antman");
console.log("deleted",val)