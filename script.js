let buttonColor = ["green", "red", "blue", "yellow"];
let gameBattern = [];
let userClickPattern = [];
let level = 0;
let started = false;


$(document).keydown(function(){
    if(!started){
        $("#level-title").text("Level " + level)
        nextSequance();
        started = true;
    }
});


$(".btn").click(function(){
    let userChoiceColor = $(this).attr("id");
    userClickPattern.push(userChoiceColor);
    playSound(userChoiceColor);
    animationPress("#"+userChoiceColor, "pressed");
    checkAnswer(userClickPattern.length-1);
});

function checkAnswer(currentLevel){
    if(userClickPattern[currentLevel] === gameBattern[currentLevel]){
        if(userClickPattern.length === gameBattern.length){
            setTimeout(function(){
                nextSequance();
            }, 1000);
        }
    }
    else{
        whenUserMakeMistake();
    }
};


function whenUserMakeMistake(){

    $("#level-title").text("GAME OVER! Press Any Key To Restart");

    playSound("wrong");

    animationPress("body", "game-over");

    stackOver();
}

function nextSequance(){
    userClickPattern = [];
    level++;
    $("#level-title").text("Level " + level);
    let randomNumber = Math.floor(Math.random() * 4);
    let randomChosenColor = buttonColor[randomNumber];
    gameBattern.push(randomChosenColor);

    $("#"+randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColor);
}

function playSound(name){
    var audio = new Audio('sounds/'+name+'.mp3');
    audio.play();
}

function animationPress(element, classToApply){
    $(element).addClass(classToApply);
    setTimeout(function () {
        $(element).removeClass(classToApply);
    }, 100);
}

function stackOver(){
    gameBattern = [];
    started = false;
    level = 0;
}



