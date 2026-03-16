//set:it is collection of unique values-which make it diff from array(it can contain duplicate value)
/*
let arr = [10,20,10,30,10]
const set1 = new Set(arr);
console.log(typeof set1);               //object
console.log(set1);                      //Set(4) { 10, 20, 30, 40 }//duplicate ko ignore kr dega
*/
/*
//set1.add(val)
set1.add(4);
set1.add(6);
set1.add("Rohit");
set1.add(30);
console.log(set1);                      //Set(7) { 10, 20, 30, 40, 4, 6, 'Rohit' }

// set1.delete(val)
set1.delete(6);
console.log(set1);                      //Set(6) { 10, 20, 30, 40, 4, 'Rohit' }
console.log(set1.size);                 //6
*/

//real life eg of set uses: instagram id unique hona chaiye
/*
const user_id = new Set(["rohit_negi9","Mohi_91","ravi.93","chavi_90","sumit._90"]);
let new_user = "rohit_negi9";
console.log(user_id.has(new_user)); //true//T-mtlb hai F-mtlb nhi hai
user_id.clear();
console.log(user_id);               //Set(0) {}
*/

//converting array into set

let arr = [10,30,20,10,40,50,30];
const set1 = new Set(arr);
console.log(set1);                  //Set(5) { 10, 30, 20, 40, 50 }

//converting set into array spred
arr = [...set1];
console.log(arr);                    //[ 10, 30, 20, 40, 50 ]



//merging set into a single set
/*
let set1 = new Set([10,20,30,40,50]);
let set2 = new Set([10,20,70,40]);
let set3 = new Set([...set1,...set2]);
console.log(set3);//Set(6) { 10, 20, 30, 40, 50, 70 }
let arr=[...set3] 
console.log(arr); //[ 10, 20, 30, 40, 50, 70 ]
*/

// intersection
// filter: array
// const result =  new Set([...set1].filter((num)=>set2.has(num)));

// console.log(result)

//  Iterate over set
// for of: iterator
// for(let value of set1)
//     console.log(value);
// for each 
//set1.forEach((value)=>console.log(value));


