let ranNum = Math.floor(Math.random()*10)+1;

let guess = Number(prompt("Enter a number from 1-10: "));

if (ranNum != guess && guess != 999)
{
    let guesnum = 0;
    while(ranNum != guess)
    {
        guess = Number(prompt("nope, try again"));
        guesnum += 1;
    }
    alert("took you " + guesnum + " tries.");
}
else if (guess == 999)
{
    alert("ending game");
}
else
{
    alert("first try, nice");
}
