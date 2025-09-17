let body = document.querySelector(`body`);

let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let gameOver = false;
let level = 0;

let h2 = document.querySelector("h2");
let allBtns = document.querySelectorAll(".btn");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("game is started");
    started = true;
    levelUp();
  }
});

for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

// function declarations

function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function correctFlash(btn) {
  btn.classList.add("correctFlash");
  new Audio("./assets/rightanswer.mp3").play();
  setTimeout(function () {
    btn.classList.remove("correctFlash");
  }, 250);
}

function levelUp() {
  level++;
  h2.innerText = `Level= ${level}`;
  userSeq = [];
  console.log(userSeq);

  let randNum = Math.random() * 4;

  let randIdx = Math.floor(randNum);
  let randColor = btns[randIdx];
  let randBtn = document.querySelector(`.${randColor}`);
  gameSeq.push(randColor);
  console.log(gameSeq);
  gameFlash(randBtn);
}

function btnPress() {
  if (started == false || gameOver == true) {
    return;
  }
  let btn = this;

  userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(btn, userSeq.length - 1);
}

function wrongFlash(body) {
  body.classList.add("wrongFlash");
  new Audio("./assets/wronganswer.mp3").play();
  setTimeout(function () {
    body.classList.remove("wrongFlash");
  }, 250);
}

function checkAns(btn, idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
    console.log("same value");
    correctFlash(btn);
  } else {
    console.log("btn", btn);
    gameOver = true;
    showVideo(btn);
    wrongFlash(body);

    setTimeout(() => {
      reset();
      h2.innerText = `game over! Press any key to start.`;
    }, 4000);
  }
}

function reset() {
  started = false;
  gameOver = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
  allBtns.forEach(function (btn) {
    btn.innerHTML = "";
  });
}

function showVideo(btn) {
  const videoElement = document.createElement("video");
  const sourceElement = document.createElement("source");
  sourceElement.setAttribute("type", "video/mp4");
  sourceElement.setAttribute("src", "./assets/wrong-answer.mp4");
  videoElement.height = 200;
  videoElement.width = 200;
  btn.appendChild(videoElement);
  videoElement.appendChild(sourceElement);
  videoElement.play();
}
