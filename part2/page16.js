// function greet(name,callback){
//    callback();
// }
// greet("amma",()=>{
//     console.log("hello");
// });

function greet(name,callback){
   callback();
   console.log('welcome ${name}')
}
greet("amma",()=>{
    console.log("hello");
});