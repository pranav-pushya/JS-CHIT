let marks = {
math: Number(prompt("Enter Math marks")),
science: Number(prompt("Enter Science marks")),
english: Number(prompt("Enter English marks")),
computer: Number(prompt("Enter Computer marks")),
hindi: Number(prompt("Enter Hindi marks"))
}
let sum = 0;
for (let subject in marks) {
sum += marks [subject];
count++;
}
let percentage = sum /count;
console.log("Percentage = ",percentage);
if (percentage >= 90) {
    console.log("Grade A");
} else if (percentage >= 80) {
    console.log("Grade B");
} else if (percentage >= 70) {
    console.log("Grade C");
} else if (percentage >= 60) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}