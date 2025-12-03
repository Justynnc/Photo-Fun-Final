let img;

function draw() {
    if (img) {
    image(img, 2, 2, 300, 300);
  }
}

function handleFile(file) {
  if (file.type === 'image') {
    img = loadImage(file.data, () => {
      console.log("Image loaded successfully!");
    });
  } else {
    console.log('Not an image file!');
    img = null; // Clear previous image if a non-image file is selected
  }


}

function setup() {
  createCanvas(400, 400);
  
  input = createFileInput(handleFile);
  input.hide(); // Hide the default input element

  loadButton = createButton('Load Image');
  loadButton.position(250, 550);
  loadButton.style("color: blue");
  loadButton.style('color: black');
  loadButton.size(120,40)
  loadButton.mousePressed(() => input.elt.click());
  
  fm = createButton("Frame");
  fm.position(270, 390);
  fm.style("color:white");
  fm.style("backgroundColor: black");
  fm.size(100, 30);
  cbtn = createButton("Clear Screen");
  cbtn.position(330, 70);
  cbtn.style("color:white");
  cbtn.style("backgroundColor: black");
  cbtn.size(100, 30);
  baw = createButton("Black&White");
  baw.position(5, 390);
  baw.style("color:white");
  baw.style("backgroundColor: black");
  baw.size(100, 30);
  blur1 = createButton("Blur");
  blur1.position(140, 390);
  blur1.style("color:white");
  blur1.style("backgroundColor: black");
  blur1.size(100, 30);
  invert1 = createButton('Invert');
  invert1.position(5,430);
  invert1.style("color:white");
  invert1.style('backgroundColor: black')
  invert1.size(100, 30);  
  post1 = createButton('Posterize');
  post1.position(140,430);
  post1.style("color:white");
  post1.style('backgroundColor: black')
  post1.size(100, 30);  
  erode1 = createButton('Erode');
  erode1.position(270,430);
  erode1.style("color:white");
  erode1.style('backgroundColor: black')
  erode1.size(100, 30);  
  sbtn = createButton("Save");
  sbtn.position(330, 170);
  sbtn.style("color:white");
  sbtn.style("backgroundColor: black");
  sbtn.size(100, 30);
  btn = createButton("Background");
  btn.position(330, 270);
  btn.style("color:white");
  btn.style("backgroundColor: black");
  btn.size(100, 30);
  baw.mousePressed(bw);
  blur1.mousePressed(ba1);
  invert1.mousePressed(iv1);
  post1.mousePressed(po1);
  erode1.mousePressed(er1);
  cbtn.mousePressed(clearin);
  sbtn.mousePressed(b);
  fm.mousePressed(fm1);
  btn.mousePressed(bt);
}

function ba1() {
  img.filter(BLUR, 5);
}

function bw() {
  img.filter(GRAY);
}

function iv1() {
  img.filter(INVERT);
}

function po1() {
  img.filter(POSTERIZE);
}

function er1() {
  img.filter(ERODE);
}

function clearin() {
  preload();
}

function b() {
  img.save('saved');
}

function fm1() {
  let frameColor = color(255, 0, 0);
  let frameThickness = 10;
  addFrame(frameColor, frameThickness);
}

function addFrame(color, thickness) {
  noFill();
  stroke(random(1, 255), random(1, 255), random(1, 255));
  strokeWeight(thickness);
  rect(0, 0, 300, 300);
}

function preload() {
  img = loadImage("Trainparis.png");
}

function bt() {
  background(random (255), random (255), random(255));
}
