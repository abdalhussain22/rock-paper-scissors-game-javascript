// retrieve data from localstorage on startup
let score = JSON.parse(localStorage.getItem('score')) || {
        wins: 0,
        losses: 0,
        tie: 0
    };

updateScoreElemet();// show score on page  

let isAutoPlay = false;
let intervalId;

// Auto playing game
function autoPlay(){
    if(!isAutoPlay){
        document.querySelector('.js-auto-play').innerHTML = 'Stop Playing';
        intervalId = setInterval(()=>{
        const playerMove = pickComputerMove();
            playGame(playerMove);
        },1000);
        isAutoPlay = true;
    } else{
        document.querySelector('.js-auto-play').innerHTML = 'Auto Playing';
        clearInterval(intervalId);
        isAutoPlay = false;
    }
}

// Game logic
function playGame(playerMove){
    const computerMove = pickComputerMove();

    let result = '';

    updateScoreElemet(); // show score on webpage

    //This compare the moves 
    if(playerMove === 'scissors'){
        if(computerMove === 'rock') {
            result = 'You Lose.';
        } else if(computerMove === 'paper') {
            result = 'You Win.';
        } else if(computerMove === 'scissors'){
            result = 'Tie.';
        }
    } else if(playerMove === 'paper'){
        if(computerMove === 'rock') {
            result = 'You win.';
        } else if(computerMove === 'paper') {
            result = 'Tie.';
        } else if(computerMove === 'scissors'){
            result = 'You Lose.';
        }    
    } else if(playerMove === 'rock'){
        if(computerMove === 'rock') {
            result = 'Tie.';
        } else if(computerMove === 'paper') {
            result = 'You Lose.';
        } else if(computerMove === 'scissors'){
            result = 'You Win.';
        }
    }

    // This update the score
    if(result === 'You Win.') {
        score.wins += 1;
    } else if(result === 'You Lose.'){
        score.losses += 1;
    } else if(result === 'Tie.'){
        score.tie += 1; 
    }

    // save score data in localstorage.
    localStorage.setItem('score',JSON.stringify(score));

    updateScoreElemet(); // update the score on webpage
    document.querySelector('.js-move')
        .innerHTML = `You <img src="/images/${playerMove}-emoji.png" class="move-icon">
                        <img src="/images/${computerMove}-emoji.png" class="move-icon"> Computer`;

    document.querySelector('.js-result')
        .innerHTML = result;
}

// show score on page
function updateScoreElemet(){
    document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Tie: ${score.tie}`;
}

// This will select the random move
function pickComputerMove(){
    const randomNumber = Math.random();
    let computerMove = '';  
    if(randomNumber >= 0 && randomNumber < 1/3){
        computerMove = 'rock';
    } else if (randomNumber >= 1/3 && randomNumber < 2/3){
        computerMove = 'paper';
    } else if(randomNumber >= 2/3 && randomNumber < 1) {
        computerMove = 'scissors';
    }
    return computerMove;
}

// This will ask you to reset the game or not
function resetGame(){
    let result = confirm('Are you sure you want to reset the score?');

        if(result){
            score.wins = 0;
            score.losses = 0;
            score.tie = 0;

            localStorage.removeItem('score');

            updateScoreElemet();
        } else {
            result;
        }
}

// Event Listeners

// rock button
document.querySelector(".js-rock-button").addEventListener('click',()=>{
    playGame('rock');
})
// paper button
document.querySelector(".js-paper-button").addEventListener('click',()=>{
    playGame('paper');
})
// scissors button
document.querySelector(".js-scissors-button").addEventListener('click',()=>{
    playGame('scissors');
})

// Reset button
document.querySelector('.js-reset-button').addEventListener('click',()=>{
    resetGame();
})

// auto-play button
document.querySelector('.js-auto-play').addEventListener('click',()=>{
    autoPlay();
})

// play game on pressing keys 
document.body.addEventListener('keydown',(event)=>{
    switch(event.key){
        case 'r': // select Move as Rock
            playGame('rock');
        break;
        case 'p': // select Move as Paper
            playGame('paper');
        break;
        case 's': // select Move as Scissors
            playGame('scissors');
        break;
        case 'a': // Play game as an autoplay
            autoPlay();
        break;
        case 'Backspace' || 'backspace': // reset the game score
            resetGame();
        break;
    }
})