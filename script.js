function computerchoice(){
choice=Math.random();
n= Math.floor(choice*3);

switch(n)
{
  case 0:
    {
      n="rock";
      break;
    }
  case 1:
    {
      n="paper";
      break;
    }
  case 2:
    {
      n="scissors";
      break;
    }
}
return n;
}


function playround(c1,c2){
if(c1==c2) {
    console.log("Tie");
    return 0;
}
else if(c1=="rock"&& c2=="scissors"|| c1=="scissors"&&c2=="paper"||c1=="paper"&&c2=="rock")
{
    winner="player"
    console.log("player wins")
}
else
{
    winner="computer"
    console.log("computer wins")
}
return winner;
}

function score(result)
{
    if(result=="player")
      pscore++;
    else if(result=="computer")
      cscore++;
    else 
      return 0;
}

let winner;
let pscore=0;
let cscore=0;
let i;

for(i=0;i<5;i++)
{
c1 = prompt("Enter:\n rock\n paper\n scissors");
console.log("User choice:",c1);

c2=computerchoice();
console.log("Computer choice:",c2);

result=playround(c1,c2);

score(result);
}
console.log("player score:",pscore);
console.log("computer score:",cscore);

if(pscore>cscore){
  console.log("player wins!")
}
else if(pscore<cscore){
  console.log("computer wins!")
}
else{
  console.log("It's a tie!")
}

