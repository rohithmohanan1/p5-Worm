// let t = 0;

// function setup() {
//   createCanvas(600, 600);
//   background(9);
//   stroke(255, 100);
// }

// function draw() {
//     background(0,90)
//   t += PI / 240;
//   for (let i = 10000; i--;) {
//     a(i, i / 235);
//   }
// }

// function a(x, y, d = mag(k = (4 + sin(y * 2 - t) * 3) * cos(x / 29), e = y / 8 - 13)) {
//   let q = 3 * sin(k * 2) + 0.3 / k + sin(y / 25) * k * (9 + 4 * sin(e * 9 - d * 3 + t * 2));
//   let c = d - t;
//   point(q + 30 * cos(c) + 200, q * sin(c) + d * 39 - 220);
// }




// let t = 0;

// function setup() {
//   createCanvas(windowWidth, windowHeight);
//   background(9);
//   stroke(255, 96);
// }

// function draw() {
//   background(9); // or background(0, 20) for trails
//   t += PI / 240;
//   for (let i = 10000; i--;) {
//     a(i, i / 235);
//   }
// }

// function a(x, y, d = mag(k = (4 + sin(y * 2 - t) * 3) * cos(x / 29), e = y / 8 - 13)) {
//   let q = 3 * sin(k * 2) + 0.3 / k + sin(y / 25) * k * (9 + 4 * sin(e * 9 - d * 3 + t * 2));
//   let c = d - t;
//   point(q + 30 * cos(c) + width / 2, q * sin(c) + d * 39 + height / 2);
// }

// function windowResized() {
//   resizeCanvas(windowWidth, windowHeight);
//   background(9);
// }




// let t = 0;

// function setup() {
//   createCanvas(windowWidth, windowHeight);
//   background(9);
//   stroke(255, 96);
// }

// function draw() {
//   background(9);
//   t += PI / 240;

//   let rows = 200; // number of lines vertically
//   for (let i = rows * 50; i--;) {
//     let x = i;
//     let y = i / 5; // finer detail
//     a(x, y);
//   }
// }

// function a(x, y, d = mag(k = (4 + sin(y * 2 - t) * 3) * cos(x / 29), e = y / 8 - 13)) {
//   let q = 3 * sin(k * 2) + 0.3 / k + sin(y / 25) * k * (9 + 4 * sin(e * 9 - d * 3 + t * 2));
//   let c = d - t;

//   let px = q + 30 * cos(c) + width / 2;
//   let py = q * sin(c) + d * 39;

//   point(px, py);
// }

// function windowResized() {
//   resizeCanvas(windowWidth, windowHeight);
//   background(9);
// }



let t = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  stroke(255, 96);
  strokeWeight(1);
  background(0);
}

function draw() {
  background(0); 
  t += PI / 240;

  for (let i = 10000; i--;) {
    a(i, i / 235);
  }
}

function a(x, y, d = mag(k = (4 + sin(y * 2 - t) * 3) * cos(x / 29), e = y / 8 - 13)) {
  let q = 3 * sin(k * 2) + 0.3 / k + sin(y / 25) * k * (9 + 4 * sin(e * 9 - d * 3 + t * 2));
  let c = d - t;

  let px = q + 30 * cos(c) + width / 2;
  let py = q * sin(c) + d * 39 + height / 2 - 220;

  point(px, py);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(0);
}