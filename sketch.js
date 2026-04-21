let prompts = ["stress", "home", "summer", "2x2", "childhood"];
let currentPage = 0;
let allObjects = [[], [], [], [], []];

let currentColor = [200, 200, 200];
let currentEmoji = "";
let currentMode = "circle";
let currentText = "";
let logo;

function preload() {
  logo = loadImage("logo.png");
}

function setup() {
  createCanvas(600, 400);

  // shapes
  let circleButton = createButton("●");
  circleButton.position(0, 410);
  circleButton.mousePressed(function () {
    currentMode = "circle";
  });

  let squareButton = createButton("■");
  squareButton.position(25, 410);
  squareButton.mousePressed(function () {
    currentMode = "square";
  });

  // Colors
  let redButton = createButton("red");
  redButton.position(0, 440);
  redButton.mousePressed(function () {
    currentColor = [255, 100, 100];
  });

  let blueButton = createButton("blue");
  blueButton.position(40, 440);
  blueButton.mousePressed(function () {
    currentColor = [100, 149, 237];
  });

  let yellowButton = createButton("yellow");
  yellowButton.position(85, 440);
  yellowButton.mousePressed(function () {
    currentColor = [255, 255, 0];
  });

  let greenButton = createButton("green");
  greenButton.position(143, 440);
  greenButton.mousePressed(function () {
    currentColor = [0, 255, 0];
    currentMode = "circle";
  });

  let orangeButton = createButton("orange");
  orangeButton.position(198, 440);
  orangeButton.mousePressed(function () {
    currentColor = [255, 165, 0];
  });

  let purpleButton = createButton("purple");
  purpleButton.position(260, 440);
  purpleButton.mousePressed(function () {
    currentColor = [128, 0, 128];
  });

  let pinkButton = createButton("pink");
  pinkButton.position(317, 440);
  pinkButton.mousePressed(function () {
    currentColor = [255, 192, 203];
  });

  // clear
  let clearButton = createButton("clear");
  clearButton.position(610, 10);
  clearButton.mousePressed(function () {
    allObjects[currentPage] = [];
  });

  // save
  let saveButton = createButton("save as png");
  saveButton.position(610, 40);
  saveButton.mousePressed(function () {
    saveCanvas("informthroughform_" + prompts[currentPage], "png");
  });

  // emojis
  let emoji1 = createButton("💘");
  emoji1.position(0, 470);
  emoji1.mousePressed(function () {
    currentEmoji = "💘";
    currentMode = "emoji";
  });

  let emoji2 = createButton("🚕");
  emoji2.position(30, 470);
  emoji2.mousePressed(function () {
    currentEmoji = "🚕";
    currentMode = "emoji";
  });

  let emoji3 = createButton("🎯");
  emoji3.position(60, 470);
  emoji3.mousePressed(function () {
    currentEmoji = "🎯";
    currentMode = "emoji";
  });

  let emoji4 = createButton("⏰");
  emoji4.position(90, 470);
  emoji4.mousePressed(function () {
    currentEmoji = "⏰";
    currentMode = "emoji";
  });

  let emoji5 = createButton("🛩️");
  emoji5.position(120, 470);
  emoji5.mousePressed(function () {
    currentEmoji = "🛩️";
    currentMode = "emoji";
  });

  let emoji6 = createButton("👵🏻");
  emoji6.position(150, 470);
  emoji6.mousePressed(function () {
    currentEmoji = "👵🏻";
    currentMode = "emoji";
  });

  let emoji7 = createButton("🧳");
  emoji7.position(180, 470);
  emoji7.mousePressed(function () {
    currentEmoji = "🧳";
    currentMode = "emoji";
  });

  let emoji8 = createButton("🎀");
  emoji8.position(210, 470);
  emoji8.mousePressed(function () {
    currentEmoji = "🎀";
    currentMode = "emoji";
  });

  let emoji9 = createButton("🌞");
  emoji9.position(240, 470);
  emoji9.mousePressed(function () {
    currentEmoji = "🌞";
    currentMode = "emoji";
  });

  let emoji10 = createButton("🐟");
  emoji10.position(270, 470);
  emoji10.mousePressed(function () {
    currentEmoji = "🐟";
    currentMode = "emoji";
  });

  let emoji11 = createButton("💃");
  emoji11.position(300, 470);
  emoji11.mousePressed(function () {
    currentEmoji = "💃";
    currentMode = "emoji";
  });

  let emoji12 = createButton("😈");
  emoji12.position(330, 470);
  emoji12.mousePressed(function () {
    currentEmoji = "😈";
    currentMode = "emoji";
  });

  let emoji13 = createButton("🌮");
  emoji13.position(360, 470);
  emoji13.mousePressed(function () {
    currentEmoji = "🌮";
    currentMode = "emoji";
  });

  let emoji14 = createButton("🧃");
  emoji14.position(390, 470);
  emoji14.mousePressed(function () {
    currentEmoji = "🧃";
    currentMode = "emoji";
  });

  let emoji15 = createButton("🏄‍♀️");
  emoji15.position(420, 470);
  emoji15.mousePressed(function () {
    currentEmoji = "🏄‍♀️";
    currentMode = "emoji";
  });

  let textInput = createInput("");
  textInput.position(0, 500);
  textInput.attribute("placeholder", "type something...");

  let textButton = createButton("insert text");
  textButton.position(170, 500);
  textButton.mousePressed(function () {
    currentText = textInput.value();
    currentMode = "text";
  });

  let prevButton = createButton("←");
  prevButton.position(610, 70);
  prevButton.mousePressed(function () {
    if (currentPage > 0) {
      currentPage--;
    }
  });

  let nextButton = createButton("→");
  nextButton.position(650, 70);
  nextButton.mousePressed(function () {
    if (currentPage < prompts.length - 1) {
      currentPage++;
    }
  });
}

function draw() {
  if (millis() < 3000) {
    // loading screen
    background(245, 242, 238);
    image(logo, width / 2 - 100, 100, 200, 200);
    fill(180);
    textSize(12);
    textAlign(CENTER, CENTER);
    text("preparing your scrapbook...", width / 2, 320);
  } else {
    // main canvas
    background(245, 242, 238);

    image(logo, 510, 0, 80, 80);

    // prompt
    fill(0);
    textSize(18);
    textStyle(ITALIC);
    textAlign(LEFT, TOP);
    text('"' + prompts[currentPage] + '"', 10, 10);
    textStyle(NORMAL);

    // instruction text
    fill(180);
    textSize(11);
    textAlign(LEFT, TOP);
    text(
      "choose a color, emoji, or word & click anywhere on the canvas. describe this feeling without saying it.",
      10,
      38,
      480
    );

    // page indicator
    fill(180);
    textSize(11);
    textAlign(LEFT, BOTTOM);
    text(currentPage + 1 + " / " + prompts.length, 10, 380);

    // draw all objects
    for (let i = 0; i < allObjects[currentPage].length; i++) {
      let c = allObjects[currentPage][i];

      if (c.type === "circle") {
        fill(c.col[0], c.col[1], c.col[2]);
        noStroke();
        ellipse(c.x, c.y, 60, 60);
      } else if (c.type === "square") {
        fill(c.col[0], c.col[1], c.col[2]);
        noStroke();
        rectMode(CENTER);
        rect(c.x, c.y, 60, 60);
      } else if (c.type === "emoji") {
        textSize(40);
        textAlign(CENTER, CENTER);
        text(c.emoji, c.x, c.y);
      } else if (c.type === "text") {
        fill(0);
        textSize(16);
        textStyle(ITALIC);
        textAlign(LEFT, CENTER);
        text(c.content, c.x, c.y);
        textStyle(NORMAL);
      }
    }
  }
}

function mousePressed() {
  if (mouseX > 0 && mouseX < 600 && mouseY > 0 && mouseY < 400) {
    if (currentMode === "circle") {
      allObjects[currentPage].push({
        type: "circle",
        x: mouseX,
        y: mouseY,
        col: currentColor,
      });
    } else if (currentMode === "square") {
      allObjects[currentPage].push({
        type: "square",
        x: mouseX,
        y: mouseY,
        col: currentColor,
      });
    } else if (currentMode === "emoji") {
      allObjects[currentPage].push({
        type: "emoji",
        x: mouseX,
        y: mouseY,
        emoji: currentEmoji,
      });
    } else if (currentMode === "text") {
      allObjects[currentPage].push({
        type: "text",
        x: mouseX,
        y: mouseY,
        content: currentText,
      });
    }
  }
}

function windowResized() {
  resizeCanvas(600, 400);
}
