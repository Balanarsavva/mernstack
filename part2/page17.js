// function outer(){
//     let n=1
//     function inner(){
//         return n++
//     }
//     return inner
// }
// const f=outer()
// console.log(f())
// console.log(f())

// function outer(){
//     let password="1234"
//     function inner(pwd){
//         if(pwd=="password")
//             console.log("proced")
//         else
//             console.log("access denied")
//     }
//     return inner
// }
// const chkpassword=outer()
// chkpassword("1234")

function outer(){
    let password="1234"
    function inner(pwd){
        return pwd==password?"access granted":"access denied"
        }
    return inner
}
const chkpassword=outer()
 console.log(chkpassword("1234"))
