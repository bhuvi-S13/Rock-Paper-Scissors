const choices  = ["rock","paper","scissor"];
const playerscore = document.getElementById("playerscore");
const computergame = document.getElementById("computergame");
const resultdisplay = document.getElementById("resultdisplay");
const plascore = document.getElementById("plascore");
const coscore = document.getElementById("coscore");
let pscore =0;
let cscore = 0;


function playgame(yourwish){
    const compwish = choices[Math.floor(Math.random()* 3)];
    let result = " ";

    if (yourwish === compwish){
        result = "It's A Tie";
    }
    else{
        switch(yourwish){
            case "rock":
                result = (compwish ==="scissor" ) ? "You Win!" : "You Loss!";
                break;
            case "paper":
                result=(compwish === "rock") ? "You Win!" : "You Loss!";
                break;
            case "scissor":
                result = (compwish ==="paper") ? "You Win!" : "You Loss!";
                break;
        }
    }
    playerscore.textContent = `PLAYER : ${yourwish}`;
    computergame.textContent = `COMPUTER : ${compwish}`;
    resultdisplay.textContent = result;

    resultdisplay.classList.remove("greentex","redtext");

    switch(result){
        case "You Win!":
            resultdisplay.classList.add("greentex");
            pscore ++;
            plascore.textContent=pscore;

            break;
        
        case "You Loss!":
            resultdisplay.classList.add("redtext");
            cscore ++;
            coscore.textContent = cscore;
            
            break;
    
               }
    
    }
   
