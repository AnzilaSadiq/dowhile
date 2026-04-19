// do while loop


// let i = 1;
// while (i <= 5) {
//     console.log(i)
//     i++;
// }

// let paswrd = "";

// while(paswrd !== "anzila"){
//     paswrd = prompt("Enter a password")
//     console.log(paswrd)
// }

// let add = 0;
// let user = Number(prompt("Enter a number"));
// while (user !== 0) {
//     add = add + user;
//     Number(prompt("Enter a number"))
// }
// alert(`total sum of ${user}`)

// let add = 0;
// let number = Number(prompt("enter a number"));

// while(number !== 0){
//     add = add + number;
//     number = Number(prompt("enter a number"));
// }
// alert(`total sum: ${add}`)

// let choice;

// do{
//     choice = prompt('1.Tea , 2.coffee, 3.Exit::choose number')
// }while(choice !== '3'){
//     document.write("<h1>THANK YOU</h1>")
// }

// let num = 7;
// let guess;
// do {
//     guess = Number(prompt("Enter a number b/w 1 to 10"))
//     if (guess > num) {
//         alert("it's to high")
//     } else if (guess < num) {
//        alert("it's to low")
//     } else {
//         document.write("You are correct")
//     }
// } while (num !== guess);



// nested loop

// for (let i = 1; i <= 3; i++) {
//     for (let j = 1; j <= 2; j++){
//         console.log(`i: ${i} , j: ${j}`)
//     }
// }

// for(let i = 1; i <= 5; i++){
//     for(let j = 1; j <= i; j++){
//         console.log(`i: ${i} , j: ${j}`)
//     }
// }

// for(let i = 1; i <= 5; i++){
//     for(let j = 1; j <= i; j++){
//         document.write(j + " ")
//     }
//     document.write("<br>")
// }

for (let i = 5; i >= 1; i--) {
    for (let j = 5; j >= i; j--) {
        document.write(j + " ")
    }
    document.write("<br>")
}

