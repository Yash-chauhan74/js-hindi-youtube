const accountId = 144553
let accountEmail = "yash@google.com"
var accountPassword = "12345"
accountCity = "jaipur"
let accountState;

// accountId = 2 //not allowed
accountEmail = "hc@ed.com"
accountPassword = "212121"
accountCity = "bengaluru"
 

console.log(accountId);

/*
prefer not to use var  // var har jgha change ho jata h agge jha bhi use krte h 
because of issue in block scope and functional scope
*/
console.table([accountId , accountEmail, accountPassword, accountCity, accountState])
