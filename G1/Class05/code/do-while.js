let password;
const correctPassword = "P@ssw0rd";

//the user will be able to enter the pssword at least once
//if he gets it correctly then the condition will be false and the loop will end
//if he gets it wrong - it will loop and give him a chance to enter pass again
do {
    password = prompt("Enter your password");
} while (password !== correctPassword);

console.log("Login successful");