
let name = prompt("What is your name?");
let age = Number(prompt("How old are you?"));
let city = prompt("What city do you live in?");
let favoriteColor = prompt("What is your favorite color?");
let pet = prompt("What is your favorite animal?");
let food = prompt("What is your favorite food?");
let bestFriend = prompt("What is your best friend's name?");
let luckyNumber = Number(prompt("What is your lucky number?"));
 

let nextYearAge = age + 1;
let magicNumber = luckyNumber * 2;
 

let story =
"Once upon a time, " + name + " lived in a small house in " + city + " with a very strict stepmother. " +
"Even though " + name + " was only " + age + " years old, they dreamed of going to the royal ball wearing a beautiful " + favoriteColor + " outfit. " +
"One day, a magical fairy appeared beside a talking " + pet + " and said the secret number for magic was " + magicNumber + ". " +
"Plot twist: the prince was actually terrible at dancing and accidentally slipped into the dessert table full of " + food + "! " +
"Luckily, " + name + " and their best friend " + bestFriend + " helped clean up the mess before midnight. " +
"The fairy used one last spell so everyone could laugh together happily. " +
"Before leaving, the prince announced that " + name + " would always get free pizza at the castle forever. " +
"In the end, everyone danced while the talking " + pet + " wore blue glass slippers and sang all night long!";


alert(story);
console.log(story);
 