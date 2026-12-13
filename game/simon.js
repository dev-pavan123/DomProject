 let gameSeq = [];
 let userSeq = [];


let btns = ["yellow", "red", "purple", "green"];
 let started = false;
 let level = 0;

 let highestScore = 0;

 let h2 = document.querySelector("h2");
 let highScoreDisplay  = document.querySelector("#high-score");


 document.addEventListener("keypress", function(){
     if(started == false){
        console.log("game is started");
        started = true;

        levelUp();
     }

 });

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){

        btn.classList.remove("flash");
    }, 250);
}

function userflash(btn){
    btn.classList.add("user");
    setTimeout(function(){

        btn.classList.remove("user");
    }, 250);
}

 function levelUp(){
    userSeq = [];
    level++;
     h2.innerText = `level ${level}`;

      let randIdx = Math.floor(Math.random()*3);
      let randColor = btns[randIdx];
      let randBtn = document.querySelector(`.${randColor}`);
    //   console.log(randColor);
    //   console.log(randIdx);
    //   console.log(randBtn);

    gameSeq.push(randColor);
    console.log(gameSeq);
      // random button choose
      btnflash(randBtn);
 }



 function checkAns(idx ){
//   console.log("current level : ", level);

//   let idx = level-1;  // isko delete karna hai.

if(userSeq[idx] == gameSeq[idx]){
    // console.log("same value");
    if(userSeq.length === gameSeq.length){
       setTimeout(levelUp,1000);
       //   levelUp();
    }
   
     
}else{

    if(level > highestScore){
        highestScore = level;
        highScoreDisplay.innerText = `Highest Score : ${highestScore}`;
    }


    h2.innerHTML = `Game Over! your score is <b>${level} </b> <br>Press any key to start`;
    document.querySelector("body").style.backgroundColor = "red";


     setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";

     },150);


     
    reset();
}

 }

 function btnPress(){
     let btn = this;
     userflash(btn);


    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    //  console.log(userColor);

    checkAns(userSeq.length-1);

 }







 let allBtns = document.querySelectorAll(".btn");
 for(btn of allBtns){
    btn.addEventListener("click", btnPress);
 }

 function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;


 }