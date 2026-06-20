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

let c1;
let winner;
let pscore=0;
let cscore=0;
let i;
let c2;
let result;


  const rockbtn = document.querySelector(".rock");
  const paperbtn = document.querySelector(".paper");
  const scissorsbtn = document.querySelector(".scissors");

  const playerscore = document.querySelector(".pscore");
  const compscore = document.querySelector(".cscore"); 

  const heading = document.querySelector(".winner");
  rockbtn.addEventListener("click",()=>{
    console.log("user has selected rock");
    c1="rock";
    round();
  });

  paperbtn.addEventListener("click",()=>{
    console.log("user has selected paper");
    c1="paper";
    round();
  });

  scissorsbtn.addEventListener("click",()=>{
    console.log("user has selected scissors");
    c1="scissors";
    round();
  });


function round()
{

c2=computerchoice();
console.log("Computer choice:",c2);

result=playround(c1,c2);

score(result);

playerscore.textContent=pscore;
compscore.textContent=cscore;

if(pscore==5){
  console.log("player wins!");
  rockbtn.disabled=true;
  paperbtn.disabled=true;
  scissorsbtn.disabled=true;
  heading.textContent="Player wins!!!";
  restartbtn.style.display="block";
}
else if(cscore==5){
  console.log("computer wins!");
  rockbtn.disabled=true;
  paperbtn.disabled=true;
  scissorsbtn.disabled=true;
  heading.textContent="Computer wins!!!";
  restartbtn.style.display="block";
}
};

const restartbtn = document.querySelector(".restart");
   restartbtn.style.display="none";
  restartbtn.addEventListener("click",()=>{
    console.log("restart the game");
    pscore=0;
    cscore=0;
    rockbtn.disabled=false;
    paperbtn.disabled=false;
    scissorsbtn.disabled=false;
    heading.textContent="";
    playerscore.textContent=pscore;
    compscore.textContent=cscore;
  });
 