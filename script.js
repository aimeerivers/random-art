// Artistic fonts to choose from
const TITLE_FONTS = [
  'cursive',
  'fantasy',
  'monospace',
  'Brush Script MT, cursive',
  'Papyrus, fantasy',
  'Comic Sans MS, cursive',
  'Impact, fantasy',
  'Copperplate, fantasy',
  'Chalkduster, fantasy',
  'Luminari, fantasy',
  'Marker Felt, cursive',
  'Noteworthy, cursive',
  'Snell Roundhand, cursive',
  'Trattatello, fantasy',
];

function randomTitleStyle() {
  const left = randomInt(0, window.innerWidth - 300);
  const top = randomInt(0, window.innerHeight - 80);
  const rotate = randomInt(-30, 30);
  const font = TITLE_FONTS[randomInt(0, TITLE_FONTS.length - 1)];
  const opacity = (Math.random() * 0.3 + 0.3).toFixed(2); // 0.3-0.6
  const fontSize = `${randomInt(3, 12)}vw`; // 3vw to 12vw
  return {
    left: `${left}px`,
    top: `${top}px`,
    transform: `rotate(${rotate}deg)`,
    fontFamily: font,
    opacity: opacity,
    color: randomColor(),
    letterSpacing: `${randomInt(0, 8)}px`,
    textShadow: `0 0 ${randomInt(2, 16)}px ${randomColor()}`,
    fontSize: fontSize,
  };
}

function renderTitle() {
  const titleDiv = document.getElementById('art-title');
  if (!titleDiv) return;
  titleDiv.textContent = 'Random Abstract Art';
  const style = randomTitleStyle();
  Object.assign(titleDiv.style, style);
}
const container = document.getElementById('art-container');
const SHAPE_TYPES = ['circle', 'rect', 'triangle', 'gradient', 'ellipse', 'diamond', 'star', 'hexagon', 'pentagon'];
const COLORS = [
  '#ff6f61', '#6b5b95', '#feb236', '#d64161', '#ff7b25',
  '#b5ead7', '#c7ceea', '#ffdac1', '#e2f0cb', '#f6abb6',
  '#b2f7ef', '#f3ffbd', '#fdffb6', '#a0c4ff', '#ffc6ff',
  '#9bf6ff', '#caff70', '#f67280', '#355c7d', '#6c5b7b', '#99b898',
  '#ffb347', '#e5e5e5', '#bada55', '#ff69b4', '#8fd3f4', '#f7971e', '#c33764', '#1d2b64', '#43cea2', '#185a9d', '#f857a6', '#ff5858', '#f09819', '#edde5d', '#f6d365', '#fd6e6a', '#fbc2eb', '#a1c4fd', '#c2e9fb', '#d4fc79', '#96e6a1', '#f9d423', '#fc913a', '#ff4e50', '#e1eec3', '#f05053', '#e96443', '#904e95', '#eacda3', '#d6ae7b', '#eab0d1', '#b2dfdb', '#f8bbd0', '#d1c4e9', '#b3e5fc', '#c8e6c9', '#fff9c4', '#ffe0b2', '#ffccbc', '#d7ccc8', '#f5f5f5', '#cfd8dc'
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

function randomBackground() {
  const color1 = randomColor();
  const color2 = randomColor();
  const angle = randomInt(0, 360);
  document.body.style.transition = 'background 3s cubic-bezier(0.4,0,0.2,1)';
  document.body.style.background = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
}

function createShape() {
  const type = SHAPE_TYPES[randomInt(0, SHAPE_TYPES.length - 1)];
  const size = randomInt(200, 700); // bigger shapes
  const left = randomInt(-150, window.innerWidth - size + 150);
  const top = randomInt(-150, window.innerHeight - size + 150);
  const rotate = randomInt(0, 360);
  const el = document.createElement('div');
  el.className = 'art-shape';
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;
  el.style.width = `${size}px`;
  el.style.height = `${size}px`;
  el.style.transform = `rotate(${rotate}deg)`;
  el.style.opacity = (Math.random() * 0.5 + 0.5).toFixed(2); // random opacity between 0.5 and 1

  if (type === 'circle') {
    el.style.borderRadius = '50%';
    el.style.background = randomGradient();
    el.style.boxShadow = `0 0 ${randomInt(40, 160)}px ${randomColor()}`;
  } else if (type === 'rect') {
    el.style.borderRadius = `${randomInt(0, 50)}%`;
    el.style.background = randomGradient();
    el.style.boxShadow = `0 0 ${randomInt(40, 160)}px ${randomColor()}`;
  } else if (type === 'triangle') {
    el.style.width = '0';
    el.style.height = '0';
    el.style.borderLeft = `${size / 2}px solid transparent`;
    el.style.borderRight = `${size / 2}px solid transparent`;
    el.style.borderBottom = `${size}px solid ${randomColor()}`;
    el.style.background = 'none';
    el.style.boxShadow = `0 0 ${randomInt(40, 160)}px ${randomColor()}`;
  } else if (type === 'gradient') {
    el.style.background = randomGradient();
    el.style.borderRadius = `${randomInt(0, 60)}%`;
    el.style.opacity = 0.7;
  } else if (type === 'ellipse') {
    el.style.borderRadius = `${randomInt(40, 100)}% / ${randomInt(60, 100)}%`;
    el.style.background = randomGradient();
    el.style.boxShadow = `0 0 ${randomInt(40, 160)}px ${randomColor()}`;
  } else if (type === 'diamond') {
    el.style.background = randomGradient();
    el.style.transform += ' scale(1) rotate(45deg)';
    el.style.borderRadius = '0';
    el.style.boxShadow = `0 0 ${randomInt(40, 160)}px ${randomColor()}`;
  } else if (type === 'star') {
    el.style.background = randomGradient();
    el.style.clipPath = 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
    el.style.boxShadow = `0 0 ${randomInt(40, 160)}px ${randomColor()}`;
  } else if (type === 'hexagon') {
    el.style.background = randomGradient();
    el.style.clipPath = 'polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0% 50%)';
    el.style.boxShadow = `0 0 ${randomInt(40, 160)}px ${randomColor()}`;
  } else if (type === 'pentagon') {
    el.style.background = randomGradient();
    el.style.clipPath = 'polygon(50% 0%, 100% 38%, 81% 100%, 19% 100%, 0% 38%)';
    el.style.boxShadow = `0 0 ${randomInt(40, 160)}px ${randomColor()}`;
  }

  return el;
}

function fadeIn(el) {
  setTimeout(() => {
    el.style.transform += ` scale(${randomInt(90, 130) / 100})`;
  }, randomInt(100, 800));
}

function fadeOut(el) {
  el.style.opacity = 0;
  setTimeout(() => {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, 3500);
}

function generateArt() {
  container.innerHTML = '';
  renderTitle();
  randomBackground();
  const shapes = [];
  const numShapes = randomInt(18, 32); // more shapes
  for (let i = 0; i < numShapes; i++) {
    const shape = createShape();
    container.appendChild(shape);
    shapes.push(shape);
    fadeIn(shape);
  }
  // Animate shapes fading in/out over time
  setInterval(() => {
    if (Math.random() > 0.4 && shapes.length > 0) {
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
  }, 2200); // slower interval
}

window.onload = generateArt;
