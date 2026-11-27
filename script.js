let userScore=0;
let computerScore=0;
let message=document.querySelector("#message");
const userNum=document.querySelector("#you-num");
const compNum=document.querySelector("#com-num");

const choices=document.querySelectorAll(".img");

const drawGame=()=>{
    console.log("Game was draw");
    message.innerHTML="Draw";
}

const showWinner=(userWin)=>{
    if(userWin){
        console.log("you win");
        message.innerHTML="User Win"
        userScore++
        userNum.innerHTML=userScore;

    }else{
        console.log("computer win");
        message.innerHTML="Computer Win"
        computerScore++
        compNum.innerHTML=computerScore;
    }
}

const genCompChoices=()=>{
    let options=["rock","paper","scissors"];
    //rock, paper, scissors
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}

const playGame=(choiceId)=>{
    console.log(`User Choice is ${choiceId}`);
    const computerChoice=genCompChoices();
    console.log(`Computer choice is ${computerChoice}`);

    if(choiceId===computerChoice){
        //draw
        drawGame();
    }else{
        let userWin=true;
        if(choiceId==="rock"){
            userWin=computerChoice==="paper" ? false:true;
        }else if(choiceId==="paper"){
            userWin=computerChoice==="scissors" ? false:true;
        }else{
            userWin=computerChoice==="rock" ? false:true;
        }
        showWinner(userWin);
    }

}

choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const choiceId=choice.getAttribute("id");       
        console.log("choice was clicked",choiceId);
        playGame(choiceId);
    })
})