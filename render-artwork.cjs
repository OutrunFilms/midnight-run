// Midnight Run • Al Clark / Outrun Films
// Optional wallpaper exporter. Run beside index.html with Node.js.
//   npm install --no-save @napi-rs/canvas
//   node render-artwork.cjs
// Replaces the seven PNGs in artwork/. Back up any edits first.
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createCanvas } = require('@napi-rs/canvas');

// In route order, the name, time in seconds, garage indices and random seed.
// Edit these to change the composition while keeping the live player untouched.
const shots = [
  ['tokyo-bay',       4,    [1, 0],    315],
  ['mount-fuji',      7,    [5, 2],    317],
  ['fuji-speedway',   4.15, [5, 6],    314],
  ['kyoto',           8,    [3, 4],    311],
  ['shibuya-crossing',4,    [7, 5, 6], 311],
  ['daikoku-pa',      9,    [6, 7, 1], 311],
  ['hillside-7-eleven',9,   [1, 3, 0], 311],
];

// Use the same renderer as the animation. Supply a canvas in place of the
// browser and replace the playback controls with a single-frame function.
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const start = html.indexOf('(function(){');
const end = html.indexOf("screen.removeAttribute('style');", start);
if (start < 0 || end < start) throw new Error('Renderer missing from index.html');

const document = {
  createElement() {
    const canvas = createCanvas(640, 360);
    canvas.style = {};
    return canvas;
  },
  body: { appendChild() {} },
};
const capture = vm.runInNewContext(html.slice(start, end) + `
  return function capture(index, seconds, cars, seedValue) {
    firstRoute = index;
    selectCars = () => cars.map(i => garage[i]);
    beginRun(seedValue);
    if (route !== index) throw new Error('Unexpected route ' + route);
    render(seconds);
    return screen;
  };
})();
`, { document }, { filename: 'midnight-run.js' });

const output = path.join(__dirname, 'artwork');
fs.mkdirSync(output, { recursive: true });
const wallpaper = createCanvas(3840, 2160);
const ctx = wallpaper.getContext('2d');
ctx.imageSmoothingEnabled = false;
shots.forEach(([name, seconds, cars, seed], index) => {
  const frame = capture(index, seconds, cars, seed);
  ctx.drawImage(frame, 0, 0, wallpaper.width, wallpaper.height);
  const filename = String(index + 1).padStart(2, '0') + '-' + name + '.png';
  fs.writeFileSync(path.join(output, filename), wallpaper.toBuffer('image/png'));
  console.log(filename);
});
