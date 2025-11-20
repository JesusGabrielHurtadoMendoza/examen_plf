async function fetchData() {
  const r = await fetch('/api/data/');
  return await r.json();
}

function sigmoid(x, k=6, shift=0) {
  return 1 / (1 + Math.exp(-k * (x - shift)));
}

function mapX(x, w, pad=40) {
  return pad + (x + 3) / 6 * (w - pad*2);
}

function mapY(y, h, pad=40) {
  return h - (pad + (y + 3) / 6 * (h - pad*2));
}

function draw(points, sigmoidParams, shift){
  const c = document.getElementById('plot');
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height;

  ctx.clearRect(0,0,w,h);

  ctx.strokeStyle = '#ddd';
  ctx.beginPath();
  ctx.moveTo(0, mapY(0,h));
  ctx.lineTo(w, mapY(0,h));
  ctx.moveTo(mapX(0,w), 0);
  ctx.lineTo(mapX(0,w), h);
  ctx.stroke();

  points.forEach(p => {
    ctx.beginPath();
    ctx.arc(mapX(p.x,w), mapY(p.y,h), 4, 0, Math.PI*2);
    ctx.fillStyle = p.label === 0 ? 'dodgerblue' : 'crimson';
    ctx.fill();
  });

  ctx.beginPath();
  const k = sigmoidParams.k;
  for (let i=0; i<=600; i++){
    const x = -3 + (i/600)*6;
    const s = sigmoid(x, k, shift);
    const y = (s - 0.5) * 6;
    const cx = mapX(x, w);
    const cy = mapY(y, h);
    if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
  }
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'black';
  ctx.stroke();
}

fetchData().then(data => {
  const points = data.points;
  const sig = data.sigmoid;
  const slider = document.getElementById('shift');
  const shiftVal = document.getElementById('shiftVal');

  function render(){
    const s = parseFloat(slider.value);
    shiftVal.textContent = s.toFixed(2);
    draw(points, sig, s);
  }

  slider.addEventListener('input', render);
  render();
});
