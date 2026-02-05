const maxScore = 100;
let player1TotalScore = 0;
let player2TotalScore = 0;
let playerCurrentScore = 0;
const whoStart = chooseRandomPlayerToStart();
let playerTurn;
let dice1 = document.getElementById('dice_1');
let dice2 = document.getElementById('dice_2');
let remainRoll = 5;

if (whoStart === 1){
    playerTurn = 1;
} else {
    playerTurn  = 2;
}
console.log(`player ${playerTurn} start: `);

function chooseRandomPlayerToStart(){
    return Math.floor(Math.random() * 2) + 1;
}

function rollDice(){
    const rollDice1 = Math.floor(Math.random() * 6) + 1;
    const rollDice2 = Math.floor(Math.random() * 6) + 1;
    const createDiv1 = document.createElement("div");
    const createDiv2 = document.createElement("div");
    switch (rollDice1){
        case 1:
            createDiv1.className = "dice_equal_1"
            dice1.appendChild(createDiv1);
            break
        case 2:
            createDiv1.className = "dice_equal_2"
            dice1.appendChild(createDiv1);
            break
        case 3:
            createDiv1.className = "dice_equal_3"
            dice1.appendChild(createDiv1);
            break
        case 4:
            createDiv1.className = "dice_equal_4"
            dice1.appendChild(createDiv1);
            break
        case 5:
            createDiv1.className = "dice_equal_5"
            dice1.appendChild(createDiv1);
            break
        case 6:
            createDiv1.className = "dice_equal_6"
            dice1.appendChild(createDiv1);
            break
    }
    switch (rollDice2){
        case 1:
            createDiv2.className = "dice_equal_1"
            dice2.appendChild(createDiv2);
            break
        case 2:
            createDiv2.className = "dice_equal_2"
            dice2.appendChild(createDiv2);
            break
        case 3:
            createDiv2.className = "dice_equal_3"
            dice2.appendChild(createDiv2);
            break
        case 4:
            createDiv2.className = "dice_equal_4"
            dice2.appendChild(createDiv2);
            break
        case 5:
            createDiv2.className = "dice_equal_5"
            dice2.appendChild(createDiv2);
            break
        case 6:
            createDiv2.className = "dice_equal_6"
            dice2.appendChild(createDiv2);
            break
    }
    if (rollDice1 === rollDice2){
        console.log("you get double. the turn changed");
        changeTurn();

    } else {
        playerCurrentScore += rollDice1 + rollDice2;
        console.log(`current point ${playerCurrentScore}`);
        if (playerTurn === 1){
            document.querySelector("#the_total_score_player_1").innerHTML = playerCurrentScore
        } else {
            document.querySelector("#the_total_score_player_2").innerHTML = playerCurrentScore
        }
    }
}

function changeTurn(){
    remainRoll = 5;
    if (playerTurn === 1){
        player1TotalScore += playerCurrentScore
        console.log(player1TotalScore);
        document.querySelector("#the_total_score_player_1").innerHTML = player1TotalScore
        playerTurn = 2
    } else {
        player2TotalScore += playerCurrentScore
        document.querySelector("#the_total_score_player_2").innerHTML = player2TotalScore
        console.log(player2TotalScore);
        playerTurn = 1
    }
    playerCurrentScore = 0
    console.log(`player ${playerTurn} turn: `);
}

const newGame = document.getElementById("new_game");
newGame.addEventListener("click", ()=>{
    window.location.reload();
});

const rollDices = document.getElementById("roll_dice");
rollDices.addEventListener("click", ()=>{
    if (remainRoll > 0){
        rollDice(); 
        remainRoll --
    }
});

const hold = document.getElementById("hold");
hold.addEventListener("click", ()=>{
    changeTurn();
    console.log(`player ${playerTurn} turn: `);
    if (player1TotalScore >= maxScore){
        console.log("player 1 win");
        document.querySelector("main").innerHTML = "player 1 win"
    }
    if (player2TotalScore >= maxScore){
        console.log("player 2 win");
        document.querySelector("main").innerHTML = "player 2 win"
    }
});