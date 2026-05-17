const img = document.getElementById('bird-1');
const bird = document.querySelector('.bird');

let moveSpeed = 3, gravity = 0.5;

let birdProps = bird.getBoundingClientRect();

const background = document.querySelector('.background').getBoundingClientRect();
const message = document.querySelector('.message');
const scoreValue = document.querySelector(".score_val");
const scoreTitle = document.querySelector(".score_titile");

let gameState = "Start";
img.style.display = 'none';
message.classList.add("messageStyle");

document.addEventListener('keydown', e => {
    if(e.key == "Enter" || gameState != "Play"){
        document.querySelectorAll(".pipe_sprite").forEach(e => {
            e.remove();
        })
        img.style.display = 'block';
        bird.style.top = '40h';
        gameState = 'Play' ;
        message.innerHTML = "";
        scoreTitle.innerHTML = 'Scroe: ';
        scoreValue.innerHTML = '0';
        message.classList.remove('messageStyle');
        play();
    }
})

function play(){
    function move(){
        if(gameState != 'Play') return;
        let pipeSprite = document.querySelectorAll('.pipe_sprite')
        pipeSprite.forEach(element => {
            let pipeSpriteProps = element.getBoundingClientRect();
            birdProps = bird.getBoundingClientRect()
            
        })
    }

}