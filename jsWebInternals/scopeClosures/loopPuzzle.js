for(var i = 0; i < 5; i++) {
    setTimeout(() => {
        console.log(i)
    });
}
// 5,5,5,5,5
// var is not block scope
// so once the 5 functions are created it links to that place
// when all the functions last updated value will be listed

for(var i = 0; i < 5; i++) {
    (function(n) {
        setTimeout(() => {
          console.log(n)  
        });
    })(i)
}
// 0,1,2,3,4
// IIFE (Immediate Invoke Function Expression)
// receives each n as a new value, 
// it creates new scope on every function creation
// when it print loop count printed