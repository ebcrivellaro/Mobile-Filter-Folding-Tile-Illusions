//Esse é o código que aplica o filtro com a camera do celular
let capture;
let modoGradeAlternativo = false;

let padraoRotacao = [
  ['h', 'ah', 'h', 'ah'],
  ['ah', 'h', 'ah', 'h'],
  ['h', 'ah', 'h', 'ah'],
  ['ah', 'h', 'ah', 'h']
];

function setup() {
  createCanvas(displayWidth, displayHeight);

  let constraints = {
    audio: false,
    video: {
      facingMode: {
        exact: "environment"
      }
    }
  };

  capture = createCapture(constraints);
  capture.hide();
}

function draw() {
  image(capture, 0, 0);

  let x, y, rectWidth, rectHeight;
  let cols, rows;
  let cellWidth, cellHeight;

  if (modoGradeAlternativo) {
    cols = 4;
    rows = 4;
    let lado = min(capture.width, capture.height) * 0.7;
    rectWidth = rectHeight = lado;
    x = (width - lado) / 2;
    y = (height - lado) / 4;
    cellWidth = cellHeight = lado / 4;
  } else {
    cols = 3;
    rows = 4;
    rectWidth = capture.width * 0.7;
    rectHeight = capture.height * 0.7;
    x = (width - rectWidth) / 2;
    y = (height - rectHeight) / 4;
    cellWidth = rectWidth / cols;
    cellHeight = rectHeight / rows;
  }

  stroke(255);
  noFill();
  rect(x, y, rectWidth, rectHeight);

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      let cellX = x + i * cellWidth;
      let cellY = y + j * cellHeight;

      let imgSection = capture.get(cellX, cellY, cellWidth, cellHeight);

      push();
      translate(cellX + cellWidth / 2, cellY + cellHeight / 2);

      if (modoGradeAlternativo) {
        let tipo = padraoRotacao[j][i];
        if (tipo === 'h') {
          rotate(HALF_PI); // Sentido horário
        } else if (tipo === 'ah') {
          rotate(-HALF_PI); // Sentido anti-horário
        }
      } else {
        let cellNumber = i + j * cols + 1;
        if (cellNumber % 2 != 0) {
          rotate(-HALF_PI);
        } else {
          rotate(HALF_PI);
        }
      }

      image(imgSection, -cellWidth / 2, -cellHeight / 2, cellWidth, cellHeight);
      pop();
    }
  }
}

function touchStarted() {
  modoGradeAlternativo = !modoGradeAlternativo;
}
