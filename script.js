let userScore = 0;
let compScore = 0;
let matches = 0;
const matchesText = document.querySelector("#matches")
const userScorePara = document.querySelector("#user")
const compScorePara = document.querySelector("#comp")
const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")


const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    let a = Math.floor(Math.random() * 3);
    return options[a];
};


const draw = () => {
    console.log("Game is Draw");
    msg.innerHTML="Game is Draw!!!";
    msg.style.backgroundColor="#264653";
};


const showWin = (userWin,userChoice,compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerHTML=userScore;
        console.log("You Win!!!");
        msg.innerHTML=`You Win!!! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    } else {
        compScore++;
        compScorePara.innerHTML=compScore;
        console.log("You Lose!!!");
        msg.innerHTML=`You Lose!!! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
    matches++;
    matchesText.innerHTML=`Matches : ${matches}`;
};


const playGame = (userChoice) => {
    console.log("userChoice was = ", userChoice);
    //Gen Comp Choice
    const compChoice = genCompChoice();
    console.log("compChoice was = ", compChoice);

    if (userChoice === compChoice) {
        draw();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWin(userWin,userChoice,compChoice);
    }
};


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        userChoice = choice.getAttribute("id");
        playGame(userChoice);

    });
});
