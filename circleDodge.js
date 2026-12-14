startPoint = 20000
let rectX = 200;
let rectY = 200;
let circleX = 250;
let circleY = 500;
let dodgers = [];

let running = true;
function setup() {
  createCanvas(600, 600);
  for (let i = 0; i < 1000; i++) {
    dodgers.push({
      x: random() * width,
      y: -(random() * startPoint),
      speed: 1,
      r: random() * 20 + 10,
    });
  }
}

function draw() {
  if (running){
  circleX = circleX + Math.random() * (10 - -10) - 10;
  if (circleX < 1) {
    circleX = 300;
  }
  if (circleX > 600) {
    circleX = 300;
  }

  for (let dodger of dodgers) {
    dodger.y = dodger.y + dodger.speed;
    if (dodger.y > 610) {
      dodger.y = -(random() * startPoint);
    }
    if (
      dodger.y > rectY - dodger.r &&
      dodger.y < rectY + 20 + dodger.r &&
      dodger.x > rectX - dodger.r &&
      dodger.x < rectX + 90 + dodger.r
    ) {
      dodger.y = -(random() * startPoint);
    }
    if (
      dodger.y > circleY - dodger.r &&
      dodger.y < circleY + 50 + dodger.r &&
      dodger.x > circleX - dodger.r &&
      dodger.x < circleX + 50 + dodger.r
    ) {
       running = false;
    }
  }
  if (keyIsDown(LEFT_ARROW)) {
    rectX = rectX - 10;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    rectX = rectX + 10;
  }
  if (keyIsDown(UP_ARROW)) {
    rectY = rectY - 10;
  }
  if (keyIsDown(DOWN_ARROW)) {
    rectY = rectY + 10;
  }
  if (keyIsDown("a")) {
    rectX = rectX - 10;
  }
  if (keyIsDown("d")) {
    rectX = rectX + 10;
  }
  if (keyIsDown("w")) {
    rectY = rectY - 10;
  }
  if (keyIsDown("s")) {
    rectY = rectY + 10;
  }

  if (rectX > 580) {
    rectX = 580;
  }
  if (rectY > 590) {
    rectY = 590;
  }
  if (rectX < 1) {
    rectX = 1;
  }
  if (rectY < 400) {
    rectY = 400;
  }

  background(220);
  fill("white");
  rect(rectX, rectY, 90, 20);
  circle(circleX, circleY, 50);

  fill("red");
  for (let dodger of dodgers) {
    circle(dodger.x, dodger.y, dodger.r * 2);
  }
  } else {
    background("BLACK")
    textSize(100);
    fill("red")
    text("GAME OVER💀", 100, 100, 100);
     }
  }
