const accountID = 45214
let email = "abc@gmail.com"
var password = "4qd32d"
city = "login"
let accountState;

/*NOTE
It is not recommended to use 'var' keyword
bacause of the scope issues
*/

console.table([accountID,email,password,city,accountState])

/*OUTPUT
┌─────────┬─────────────────┐
│ (index) │ Values          │
├─────────┼─────────────────┤
│ 0       │ 45214           │
│ 1       │ 'abc@gmail.com' │
│ 2       │ '4qd32d'        │
│ 3       │ 'login'         │
│ 4       │ undefined       │
└─────────┴─────────────────┘
*/