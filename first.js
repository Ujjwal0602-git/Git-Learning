//If we try to merge two branches such that the two branches for the same line contain :
//master : age = 20 , new : age = 90 , then there will be no conflict because git considers it as a value updation
//there will be conflict if in the same line two new updates are coming , the single update is handeled byt the git itself
//but if the line contains age = 20 ; and balance = 20 ; then there will be conflict becuase both have different meanings
const button = "Added a button" ;
console.log(button) ;

const login = "Login page added" ;
console.log(login) ;

const footer = "footer added" ;
console.log(footer) ;

const Payment = "Integrated the payment gateway" ;
console.log(Payment) ;

const upi = "Integrated the UPI also" ;
console.log(upi) ;
//git add. and git rebase --continue for rebasing
//Github is a platform to host the program

console.log("latest update") ;

//I am fixing some bug
console.log("Bug fixed") ;