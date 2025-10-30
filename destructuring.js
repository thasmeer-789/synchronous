// first & last
let arrr = ["mongo","apple",["coconut","grape"],"tomato","chilli"];
[a,b]=[arrr[0],arrr[4]];
console.log(a,b)

// swap
let arr = ["mongo","apple",["coconut","grape"],"tomato","chilli"];
[arr[1],arr[3]]=[arr[3],arr[1]];
console.log(arr);

//  nested array
let arr1 = ["mongo","apple",["coconut","grape"],"tomato","chilli"];
[a]=[arr[2]];
console.log(a);

// rest operator
let arr2 = ["mongo","apple",["coconut","grape"],"tomato","chilli"];
[a,b,...rest]=arr2
console.log(a);
console.log(rest);

// NEXT
// OBJECT DESTRUCTURING

//object destructuring
let obj = {
    name:"thas",
    age:21,
    mail:{
        email:"thasmeer@gmai.com",
        pass:7894556
    },
};
let  {mail:{email,pass}}=obj;
  console.log(email)
  console.log(pass)


  
  let ran = Math.random()*10000;
  console.log(ran)

  let abs =Math.abs(25);
  let pow = Math.pow(2,4);
  console.log(abs);
  console.log(pow);
  let max=Math.max(45,3,89,12);
  let min=Math.min(45,3,89,12);
  console.log(max);
  console.log(min);
  function sq(num){
    return Math.sqrt(num);


  }
  console.log(sq(16));

  let otp = Math.floor(Math.random()*10000)+1;
console.log(otp);