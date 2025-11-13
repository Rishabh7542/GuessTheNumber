let randomNumber = parseInt(Math.random()*100)+1

const submit = document.querySelector('#subt')
const input = document.querySelector('#guessField')
const guessSlot = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')

const lowOrHi = document.querySelector('.lowOrHi')
const startOver = document.querySelector('.resultParas')

const p = document.createElement('p')

let prevGuess = [];  // holds previous guesses
let numGuess = 1;  // disable submit once it reaches 10
let playGame=true;  // allow to play game after checking certain scenarios
let totalGuesses = 10
 
if(playGame){
    submit.addEventListener('click', function(e){
        e.preventDefault()
        const guess = parseInt(input.value)
        validateGuess(guess)
    });
}

function validateGuess(guess){
    if(isNaN(guess)){
        alert('Please enter a valid number')
    }
    else if(guess<1){
        alert('Please enter a number greater than 1')
    }
    else if(guess>100){
        alert('Please enter a number less than 100')
    }
    else{
        prevGuess.push(guess)
        if(numGuess>=totalGuesses){
            cleanupGuess(guess)
            displayMessage(`Game Over. Random number was ${randomNumber}`)
            endGame()
        }
        else{
            cleanupGuess(guess)
            checkGuess(guess)
        }
    }
}

function checkGuess(guess){
    if(guess===randomNumber){
        displayMessage(`You have guessed the number correctly`)
        endGame()
    }
    else if(guess<randomNumber){
        displayMessage(`Guessed number is too low!!`)
    }
    else{
        displayMessage(`Guessed number is too high!!`)
    }
}

function cleanupGuess(guess){
    input.value = ''
    guessSlot.innerHTML += ` ${guess}`
    remaining.innerHTML = `${totalGuesses-numGuess}`
    numGuess++;
}

function displayMessage(message){
    lowOrHi.innerHTML = `<h2>${message}</h2>`
}

function endGame(){
    input.value=''
    input.setAttribute('disabled', '')
    p.classList.add('button')
    p.innerHTML = `<h2 id="newGame">Start new game</h2>`
    startOver.appendChild(p)
    playGame=false
    newGame()
}

function newGame(){
    const newGameButton = document.querySelector('#newGame')
    newGameButton.addEventListener('click', function(e){
        randomNumber = parseInt(Math.random()*100)+1
        prevGuess=[]
        numGuess=0;
        guessSlot.innerHTML=''
        remaining.innerHTML = `${totalGuesses-numGuess}`
        input.removeAttribute('disabled')
        startOver.removeChild(p)
        playGame=true;
    })
}