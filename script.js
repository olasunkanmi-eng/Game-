// console.log("hello world")
// document.querySelector(".message").textContent ="hello world";
// document.querySelector\

// let radomnumber = Math.trunc {Math.random() *6 + 1};
// console.log(radomnumber);

let scoreNumber = Math.trunc(Math.random() * 20 + 1);
let score = 20;
let highscore = 0;

const displaymessage = function (message){
    document.querySelector(".message").textContent =  message;
}

document.querySelector(".check").addEventListener("click", function (){
    const guess = Number(document.querySelector(".guess").value);
    console.log(guess, typeof guess);
// when there is no input
    if (!guess) {
        displaymessage("⛔No number!");
        // when playeer wins
    }else if (guess === scoreNumber) {
        displaymessage("Correct Number!")
        document.querySelector(".number").textContent = scoreNumber
        document.querySelector("body").style.backgroundColor = "pink"
        document.querySelector(".number").style.width = "30rem"
        if (score > highscore) {
            highscore = score;
            document.querySelector(".highscore").textContent = highscore
        }
    }else if(guess !== scoreNumber){
        if (score > 1){
            displaymessage(guess > scoreNumber ? "Too high!" : "Too low!")
            score--;
            document.querySelector(".score").textContent = 0
        }else {
            displaymessage("You lost the game!")
            document.querySelector(".score").textContent = 0
        }
    }
} );

document.querySelector(".again").addEventListener("click", function (){
    score = 20;
    scoreNumber = Math.trunc(Math.random() * 20 +1);
    displaymessage("Start guessing...")
    document.querySelector(".score").textContent = score
    document.querySelector(".number").textContent = "?"
    document.querySelector(".guess").value = ""
    document.querySelector("body").style.backgroundColor = "#222"
    document.querySelector(".number").style.width = "15rem"
});