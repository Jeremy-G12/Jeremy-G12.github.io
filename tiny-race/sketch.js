
function drawRacer (x, y){
    rect(x, y, 32, 12);
    circle(x + 8, y + 12, 10);
    circle(x + 30, y + 12, 10);
}

function setup() {
  createCanvas (300,200);
  drawRacer(40,50);
  drawRacer(100,100)
}

function draw() {
  backround (240);
  for (let drawRacer = 0; drawRacer < 10; drawRacer++) {
  }
}

