const player = document.getElementById("player");
const scoreText = document.getElementById("score");
const winScreen = document.getElementById("winScreen");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const game = document.getElementById("game");

let score = 0;
let moveDirection = 0; // -1 izquierda, 1 derecha
const speed = 6;

// Ajustar altura real del juego en móviles
function setGameHeight() {
  const vh = window.innerHeight;
  game.style.height = vh + "px";
  player.style.bottom = "100px"; // siempre visible sobre botones
}
window.addEventListener("resize", setGameHeight);
window.addEventListener("orientationchange", setGameHeight);
setGameHeight();

// Movimiento con botones
function startMove(dir){ moveDirection = dir; }
function stopMove(){ moveDirection = 0; }

[leftBtn,rightBtn].forEach(btn=>{
  btn.addEventListener("touchstart", e=> { e.preventDefault(); btn.id==="leftBtn"?startMove(-1):startMove(1); });
  btn.addEventListener("touchend", stopMove);
  btn.addEventListener("mousedown", e=> { e.preventDefault(); btn.id==="leftBtn"?startMove(-1):startMove(1); });
  btn.addEventListener("mouseup", stopMove);
});

// Movimiento continuo
setInterval(()=>{
  if(moveDirection!==0){
    let newX = player.offsetLeft + moveDirection*speed;
    newX = Math.max(0, Math.min(window.innerWidth - player.offsetWidth, newX));
    player.style.left = newX + "px";
  }
},16);

// Manzanas
const appleTemplate = document.querySelector(".fruit");
const appleCount = 4;
const apples = [];

for(let i=0;i<appleCount;i++){
  const apple = appleTemplate.cloneNode(true);
  apple.style.display="block";
  game.appendChild(apple);
  apples.push({element: apple, y: Math.random()*-300, speed:4 + Math.random()*2});
}

function resetApple(a){
  a.y = -60;
  a.element.style.top = a.y + "px";
  a.element.style.left = Math.random()*(window.innerWidth - 40) + "px";
}

apples.forEach(resetApple);

const gameLoop = setInterval(()=>{
  apples.forEach(a=>{
    a.y += a.speed;
    a.element.style.top = a.y + "px";

    const appleRect = a.element.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();

    if(appleRect.bottom >= playerRect.top &&
       appleRect.left < playerRect.right &&
       appleRect.right > playerRect.left){
      score++;
      scoreText.textContent = "Puntos: " + score;
      resetApple(a);
      if(score>=30){
        winScreen.style.display = "block";
        clearInterval(gameLoop);
      }
    }

    if(a.y>window.innerHeight) resetApple(a);
  });
},20);
