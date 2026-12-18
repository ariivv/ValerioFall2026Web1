function setup() {
  createCanvas(420, 420);
  background(230);
  strokeWeight(5);
}

function draw() {
  if (mouseIsPressed) {
    stroke(250,0,0);
  } else {
    stroke(0, 255, 0);
  }
  line(mouseX  , mouseY -38, mouseX , mouseY +60);
  line(mouseX, mouseY - 56, mouseX, mouseY + 56);
}