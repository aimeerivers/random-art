const container = document.getElementById('art-container');
const SHAPE_TYPES = ['circle', 'rect', 'triangle', 'gradient'];
const COLORS = [
  '#ff6f61', '#6b5b95', '#feb236', '#d64161', '#ff7b25',
  '#b5ead7', '#c7ceea', '#ffdac1', '#e2f0cb', '#f6abb6',
  '#b2f7ef', '#f3ffbd', '#fdffb6', '#a0c4ff', '#ffc6ff',
  '#9bf6ff', '#caff70', '#f67280', '#355c7d', '#6c5b7b', '#99b898'
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomColor() {
  return COLORS[randomInt(0, COLORS.length - 1)];
}

function randomGradient() {
  const angle = randomInt(0, 360);
  const color1 = randomColor();
  const color2 = randomColor();
  return `linear-gradient(${angle}deg, ${color1}, ${color2})`;
}

function createShape() {
  const type = SHAPE_TYPES[randomInt(0, SHAPE_TYPES.length - 1)];
  const size = randomInt(80, 400);
  const left = randomInt(-100, window.innerWidth - size + 100);
  const top = randomInt(-100, window.innerHeight - size + 100);
  const rotate = randomInt(0, 360);
  const el = document.createElement('div');
  el.className = 'art-shape';
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.transform = `rotate(${rotate}deg)`;

  if (type === 'circle') {
    el.style.borderRadius = '50%';
    el.style.background = randomGradient();
    el.style.boxShadow = `0 0 ${randomInt(20, 80)}px ${randomColor()}`;
  } else if (type === 'rect') {
    el.style.borderRadius = `${randomInt(0, 40)}%`;
    el.style.background = randomGradient();
    el.style.boxShadow = `0 0 ${randomInt(20, 80)}px ${randomColor()}`;
  } else if (type === 'triangle') {
    el.style.width = '0';
    el.style.height = '0';
    el.style.borderLeft = `${size / 2}px solid transparent`;
    el.style.borderRight = `${size / 2}px solid transparent`;
    el.style.borderBottom = `${size}px solid ${randomColor()}`;
    el.style.background = 'none';
    el.style.boxShadow = `0 0 ${randomInt(20, 80)}px ${randomColor()}`;
  } else if (type === 'gradient') {
    el.style.background = randomGradient();
    el.style.borderRadius = `${randomInt(0, 50)}%`;
    el.style.opacity = 0.7;
  }

  return el;
}

function fadeIn(el) {
  setTimeout(() => {
    el.style.opacity = 1;
    el.style.transform += ` scale(${randomInt(80, 120) / 100})`;
  }, randomInt(100, 1000));
}

function fadeOut(el) {
  el.style.opacity = 0;
  setTimeout(() => {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, 2000);
}

function generateArt() {
  container.innerHTML = '';
  const shapes = [];
  const numShapes = randomInt(8, 16);
  for (let i = 0; i < numShapes; i++) {
    const shape = createShape();
    container.appendChild(shape);
    shapes.push(shape);
    fadeIn(shape);
  }
  // Animate shapes fading in/out over time
  setInterval(() => {
    if (Math.random() > 0.5 && shapes.length > 0) {
      // Fade out a random shape
      const idx = randomInt(0, shapes.length - 1);
      fadeOut(shapes[idx]);
      shapes.splice(idx, 1);
    } else {
      // Add a new shape
      const shape = createShape();
      container.appendChild(shape);
      shapes.push(shape);
      fadeIn(shape);
    }
  }, 1200);
}

window.onload = generateArt;
