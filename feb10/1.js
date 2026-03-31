let n=5;
for (let i = 0; i<=n; i++) {
    let row ="";
    let num = 1;
    for(let j=1; j<=i; j++)
    {
        row+=num;
        num+=2;    
    }
    console.log(row);
}