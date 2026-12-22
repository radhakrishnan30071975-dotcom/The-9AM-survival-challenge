// Detailed Cartoon Road Obstacles for "The 9 AM Survival Challenge"

window.ObstaclesArt = (() => {
  const { roundRect } = window.ObjectsArt;

  function drawConstruction(ctx, x, y, scale, t, options = {}) {
    const { isHighBarricade = false } = options;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Ground shadow
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.beginPath(); ctx.ellipse(0, 2, 54, 10, 0, 0, Math.PI * 2); ctx.fill();

    // Two metallic stand legs
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    roundRect(ctx, -44, isHighBarricade ? -92 : -52, 9, isHighBarricade ? 92 : 52, 3); ctx.fill(); ctx.stroke();
    roundRect(ctx, 35, isHighBarricade ? -92 : -52, 9, isHighBarricade ? 92 : 52, 3); ctx.fill(); ctx.stroke();

    // Base feet
    ctx.fillStyle = '#1E293B';
    roundRect(ctx, -50, -6, 20, 7, 3); ctx.fill();
    roundRect(ctx, 30, -6, 20, 7, 3); ctx.fill();

    // Striped hazard board (top for slide-under barricade, lower for solid barricade)
    const boardY = isHighBarricade ? -96 : -54;
    const boardH = isHighBarricade ? 28 : 26;
    ctx.save();
    roundRect(ctx, -48, boardY, 96, boardH, 5);
    ctx.clip();
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(-48, boardY, 96, boardH);
    ctx.fillStyle = '#1E293B';
    for (let sx = -64; sx < 64; sx += 22) {
      ctx.beginPath();
      ctx.moveTo(sx, boardY + boardH);
      ctx.lineTo(sx + 11, boardY + boardH);
      ctx.lineTo(sx + 23, boardY);
      ctx.lineTo(sx + 12, boardY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2.4;
    roundRect(ctx, -48, boardY, 96, boardH, 5);
    ctx.stroke();

    // Blinking hazard beacon lamps
    const blinkOn = Math.sin(t * 10) > 0;
    [-36, 36].forEach((lx) => {
      ctx.fillStyle = blinkOn ? '#F97316' : '#7C2D12';
      if (blinkOn) {
        ctx.shadowColor = '#F97316';
        ctx.shadowBlur = 10;
      }
      ctx.beginPath();
      ctx.arc(lx, boardY - 7, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    });

    if (isHighBarricade) {
      // Visual "SLIDE" arrow hint on overhead beam
      ctx.fillStyle = '#DC2626';
      ctx.font = '900 10px "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('▼ LOW ▼', 0, boardY + boardH / 2 + 1);
    }

    ctx.restore();
  }

  function drawTrafficCone(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(15,23,42,0.25)';
    ctx.beginPath(); ctx.ellipse(0, 2, 24, 7, 0, 0, Math.PI * 2); ctx.fill();

    // Heavy rubber base
    ctx.fillStyle = '#EA580C';
    ctx.strokeStyle = '#7C2D12';
    ctx.lineWidth = 2;
    roundRect(ctx, -20, -8, 40, 10, 3);
    ctx.fill(); ctx.stroke();

    // Cone body
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.moveTo(-14, -7);
    ctx.lineTo(-4, -46);
    ctx.quadraticCurveTo(0, -50, 4, -46);
    ctx.lineTo(14, -7);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // White reflective stripes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-10, -20); ctx.lineTo(10, -20); ctx.lineTo(8, -28); ctx.lineTo(-8, -28); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-6, -34); ctx.lineTo(6, -34); ctx.lineTo(4.8, -40); ctx.lineTo(-4.8, -40); ctx.closePath(); ctx.fill();

    ctx.restore();
  }

  function drawPothole(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Outer cracked rim
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 42, 16, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Inner dark pit
    const g = ctx.createRadialGradient(-4, 2, 4, 0, 0, 34);
    g.addColorStop(0, '#020617');
    g.addColorStop(0.7, '#1E293B');
    g.addColorStop(1, '#475569');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 2, 33, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cracks radiating outward
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 1.6;
    [[-36, -6, -48, -14], [34, 4, 49, 10], [-14, 14, -22, 22], [18, -12, 28, -20]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    });

    ctx.restore();
  }

  function drawWaterPuddle(ctx, x, y, scale, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Shimmering puddle shape
    const g = ctx.createLinearGradient(-44, -14, 44, 14);
    g.addColorStop(0, '#38BDF8');
    g.addColorStop(0.5, '#0EA5E9');
    g.addColorStop(1, '#0284C7');
    ctx.fillStyle = g;
    ctx.strokeStyle = 'rgba(224,242,254,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-6, 0, 38, 13, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(18, 4, 24, 9, 0.12, 0, Math.PI * 2);
    ctx.fill();

    // Sky reflection + animated ripple ring
    const ripple = (t * 0.8) % 1;
    ctx.strokeStyle = `rgba(255,255,255,${(1 - ripple) * 0.7})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(-4, 0, 6 + ripple * 24, 2 + ripple * 8, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.ellipse(-18, -4, 12, 3, -0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawTrafficSignal(ctx, x, y, scale, light = 'red') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Tall metal pole
    ctx.fillStyle = '#475569';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    roundRect(ctx, -5, -130, 10, 132, 3);
    ctx.fill(); ctx.stroke();

    // Signal head box
    ctx.fillStyle = '#1E293B';
    roundRect(ctx, -18, -148, 36, 74, 8);
    ctx.fill(); ctx.stroke();

    // Lamps
    const lamps = [
      { y: -133, color: '#EF4444', active: light === 'red' },
      { y: -111, color: '#FACC15', active: light === 'yellow' },
      { y: -89, color: '#22C55E', active: light === 'green' }
    ];
    lamps.forEach((l) => {
      ctx.fillStyle = l.active ? l.color : '#334155';
      if (l.active) {
        ctx.shadowColor = l.color;
        ctx.shadowBlur = 16;
      }
      ctx.beginPath();
      ctx.arc(0, l.y, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    });

    // Subtle stop line across lane
    if (light === 'red') {
      ctx.fillStyle = 'rgba(239,68,68,0.75)';
      ctx.fillRect(-52, -4, 104, 6);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#991B1B';
      ctx.lineWidth = 2;
      roundRect(ctx, -26, -172, 52, 20, 6);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#DC2626';
      ctx.font = '900 10px "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('STOP!', 0, -162);
    }

    ctx.restore();
  }

  return {
    drawConstruction,
    drawTrafficCone,
    drawPothole,
    drawWaterPuddle,
    drawTrafficSignal
  };
})();
