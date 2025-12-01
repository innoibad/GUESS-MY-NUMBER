let guessedNumber = Math.ceil(Math.random() * 20)
console.log(guessedNumber , '==> guessedNumber');

let userNumber = document.querySelector("#inputVal")
let userScore = document.querySelector("#Score")
let userHighScore = document.querySelector("#highscore")
let startGuessing = document.querySelector("#StartGuessing")

let score = 20
let highScore = 0
userScore.innerHTML = score
userHighScore.innerHTML = highScore

document.querySelector("#CheckBtn").addEventListener('click' , function(e){
   console.log(userNumber.value)
   if(userNumber.value == guessedNumber){
      
        score++
        startGuessing.innerHTML = 'you won'
        if(score > highScore){
           highScore = score
           userHighScore.innerHTML = highScore
         }
      }else{
       let difference = guessedNumber - userNumber.value;
         let  message;
         if(difference < 0){
            if(difference ==-1 || difference == -2 ){
               
               message = 'you are high but very clone'
            }else{
               message = 'you are high'
            }
         }else{
            if(difference ==1 || difference == 2) {
               
               message = 'you are low but very clone'
            }else{
               message = 'you are low'
            }
            
         }
         score--
         
         startGuessing.innerHTML = message
         
      }
      
      
      userScore.innerHTML = score
      
   })
   
   document.querySelector('#AgainBtn').addEventListener('click' , function(){
   userNumber.value = ''
 guessedNumber = Math.ceil(Math.random() * 20)
startGuessing.innerHTML = "Start guessing..."
score = 20
userScore.innerHTML = score

})



