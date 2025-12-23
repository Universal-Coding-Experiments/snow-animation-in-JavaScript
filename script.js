const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

const flakes = [];
const numFlakes = 1000; // more flakes for density

// Create snowflakes with depth layers
for(let i = 0; i < numFlakes; i++){
  flakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 3 + 1, // radius
    speed: Math.random() * 1 + 0.5, // fall speed
    sway: Math.random() * 1.5 + 0.5, // horizontal drift
    opacity: Math.random() * 0.5 + 0.3 // transparency
  });
}

function drawSnow(){

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.shadowColor = "rgba(255,255,255,0.8)";
  ctx.shadowBlur = 6;

  for(const f of flakes){
    ctx.globalAlpha = f.opacity;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = "white";
    ctx.fill();

    // update position
    f.y += f.speed;
    f.x += Math.sin(f.y * 0.01) * f.sway;

    // reset when off screen
    if(f.y > canvas.height){
      f.y = -f.r;
      f.x =  Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(drawSnow);

}

drawSnow();