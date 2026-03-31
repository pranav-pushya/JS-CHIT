let year = Number(prompt("Enter year :"));
let result = (year % 4 ===0 && year % 100 !==0) || (year % 400 === 0)
    ? "Leap Year"
    : "Not a Leap Year";
alert(result);