const img = document.getElementById('bird-1')
const bird = document.querySelector('.bird')

let moveSpeed = 3, gravity = 0.5;

let birdProps = bird.getBoundingClientRect()

const background = document.querySelector('.background').getBoundingClientRect()
const message = document.querySelector('.message')
const scoreValue = document.querySelector(".score_val")
const scoreTitle = document.querySelector(".score_titile")

let gameState = "Start";
img.style.display = 'none'
message.classList.add("messageStyle")

document.addEventListener('keydown', e => {
    if(e.key == "Enter" || gameState != "Play"){
        document.querySelectorAll(".pipe_sprite").forEach(e => {
            e.remove
        })
    }
})