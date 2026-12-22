// Collectibles & UI Card Illustration Renderer for "The 9 AM Survival Challenge"

window.ObjectsArt = (() => {
  function drawCoin(ctx, x, y, r, t = 0) {
    ctx.save();
    ctx.translate(x, y);
    const bob = Math.sin(t * 5) * r * 0.14;
    const spinX = Math.max(0.28, Math.abs(Math.cos(t * 4.2)));

    // Ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, r * 1.15 - bob * 0.3, r * 0.65 * spinX + r * 0.18, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, bob);
    // Glow halo
    const gradGlow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.6);
    gradGlow.addColorStop(0, 'rgba(255,220,70,0.55)');
    gradGlow.addColorStop(1, 'rgba(255,200,0,0)');
    ctx.fillStyle = gradGlow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(spinX, 1);
    // Rim
    ctx.fillStyle = '#D97706';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = Math.max(1.2, r * 0.1);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner gold face
    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#FEF08A');
    g.addColorStop(0.5, '#FACC15');
    g.addColorStop(1, '#EAB308');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
    ctx.fill();

    // Rupee symbol
    ctx.fillStyle = '#92400E';
    ctx.font = `900 ${Math.max(8, Math.round(r * 0.95))}px "Fredoka", "Nunito", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('₹', 0, r * 0.06);

    // Specular shine
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.28, -r * 0.35, r * 0.16, r * 0.32, -0.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawEnergyDrink(ctx, x, y, r, t = 0) {
    ctx.save();
    ctx.translate(x, y);
    const bob = Math.sin(t * 4.5 + 1.2) * r * 0.16;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, r * 1.25 - bob * 0.3, r * 0.65, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, bob);
    // Glow
    const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.8);
    glow.addColorStop(0, 'rgba(34,211,238,0.55)');
    glow.addColorStop(1, 'rgba(34,211,238,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(Math.sin(t * 3) * 0.12);
    const w = r * 1.05;
    const h = r * 1.65;
    // Can body
    const bodyGrad = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    bodyGrad.addColorStop(0, '#059669');
    bodyGrad.addColorStop(0.35, '#34D399');
    bodyGrad.addColorStop(0.65, '#10B981');
    bodyGrad.addColorStop(1, '#047857');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#064E3B';
    ctx.lineWidth = Math.max(1.2, r * 0.08);
    roundRect(ctx, -w / 2, -h / 2, w, h, r * 0.2);
    ctx.fill();
    ctx.stroke();

    // Metallic top & bottom
    ctx.fillStyle = '#E2E8F0';
    roundRect(ctx, -w / 2, -h / 2, w, h * 0.16, r * 0.12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#94A3B8';
    roundRect(ctx, -w / 2, h / 2 - h * 0.12, w, h * 0.12, r * 0.1);
    ctx.fill();
    ctx.stroke();

    // Lightning bolt
    ctx.fillStyle = '#FDE047';
    ctx.strokeStyle = '#713F12';
    ctx.lineWidth = Math.max(0.9, r * 0.05);
    ctx.beginPath();
    ctx.moveTo(w * 0.08, -h * 0.25);
    ctx.lineTo(-w * 0.24, h * 0.04);
    ctx.lineTo(w * 0.02, h * 0.04);
    ctx.lineTo(-w * 0.12, h * 0.3);
    ctx.lineTo(w * 0.26, -h * 0.04);
    ctx.lineTo(w * 0.0, -h * 0.04);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function drawTimeBonus(ctx, x, y, r, t = 0) {
    ctx.save();
    ctx.translate(x, y);
    const bob = Math.sin(t * 4.8 + 2.4) * r * 0.15;

    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, r * 1.2 - bob * 0.3, r * 0.7, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, bob);
    const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.75);
    glow.addColorStop(0, 'rgba(251,146,60,0.6)');
    glow.addColorStop(1, 'rgba(251,146,60,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.75, 0, Math.PI * 2);
    ctx.fill();

    // Stopwatch knob & ears
    ctx.fillStyle = '#F59E0B';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = Math.max(1.2, r * 0.09);
    ctx.fillRect(-r * 0.18, -r * 1.22, r * 0.36, r * 0.3);
    ctx.strokeRect(-r * 0.18, -r * 1.22, r * 0.36, r * 0.3);
    ctx.beginPath();
    ctx.arc(0, -r * 1.22, r * 0.24, Math.PI, 0);
    ctx.stroke();

    // Outer casing
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Clock face
    ctx.fillStyle = '#FFFBEB';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Hands spinning fast backwards (saving time!)
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = Math.max(1.4, r * 0.11);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    const a1 = -t * 4;
    ctx.lineTo(Math.cos(a1) * r * 0.45, Math.sin(a1) * r * 0.45);
    ctx.stroke();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = Math.max(1.2, r * 0.09);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r * 0.52);
    ctx.stroke();

    // -2m mini badge
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.arc(r * 0.62, -r * 0.56, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = `800 ${Math.max(7, Math.round(r * 0.42))}px "Nunito", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('-2m', r * 0.62, -r * 0.55);

    ctx.restore();
  }

  function drawShield(ctx, x, y, r, t = 0) {
    ctx.save();
    ctx.translate(x, y);
    const bob = Math.sin(t * 4.2 + 0.5) * r * 0.16;

    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, r * 1.2 - bob * 0.3, r * 0.68, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, bob);
    const pulse = 1 + Math.sin(t * 6) * 0.08;
    const glow = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.9);
    glow.addColorStop(0, 'rgba(56,189,248,0.65)');
    glow.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.scale(pulse, pulse);
    // Shield emblem
    const grad = ctx.createLinearGradient(0, -r, 0, r);
    grad.addColorStop(0, '#7DD3FC');
    grad.addColorStop(0.5, '#0EA5E9');
    grad.addColorStop(1, '#1D4ED8');
    ctx.fillStyle = grad;
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = Math.max(1.4, r * 0.1);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.85, -r * 0.62);
    ctx.quadraticCurveTo(r * 0.88, r * 0.35, 0, r * 1.05);
    ctx.quadraticCurveTo(-r * 0.88, r * 0.35, -r * 0.85, -r * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner star/highlight
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.68);
    ctx.lineTo(r * 0.48, -r * 0.44);
    ctx.quadraticCurveTo(r * 0.46, r * 0.12, 0, r * 0.56);
    ctx.quadraticCurveTo(-r * 0.46, r * 0.12, -r * 0.48, -r * 0.44);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.arc(0, -r * 0.05, r * 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Helper rounded rect
  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  // Illustrated Morning Task Card Canvases
  function renderTaskIcon(canvas, taskId, t = 0) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Warm soft card backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    if (taskId === 'brush') {
      bg.addColorStop(0, '#E0F2FE');
      bg.addColorStop(1, '#BAE6FD');
    } else if (taskId === 'bath') {
      bg.addColorStop(0, '#CCFBF1');
      bg.addColorStop(1, '#99F6E4');
    } else if (taskId === 'ready') {
      bg.addColorStop(0, '#FEF3C7');
      bg.addColorStop(1, '#FDE68A');
    } else {
      bg.addColorStop(0, '#FFEDD5');
      bg.addColorStop(1, '#FED7AA');
    }
    ctx.fillStyle = bg;
    roundRect(ctx, 0, 0, w, h, 14);
    ctx.fill();

    ctx.save();
    ctx.translate(w / 2, h / 2);

    if (taskId === 'brush') {
      // Toothpaste tube
      ctx.save();
      ctx.translate(-22, 10);
      ctx.rotate(-0.45);
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 2.5;
      roundRect(ctx, -18, -28, 36, 52, 6);
      ctx.fill();
      ctx.stroke();
      // Stripes
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(-16, -6, 32, 9);
      ctx.fillStyle = '#3B82F6';
      ctx.fillRect(-16, 4, 32, 8);
      // Cap
      ctx.fillStyle = '#2563EB';
      roundRect(ctx, -9, -40, 18, 12, 3);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Toothbrush
      ctx.save();
      ctx.translate(10, 4 + Math.sin(t * 3) * 2);
      ctx.rotate(-0.6);
      ctx.fillStyle = '#0EA5E9';
      ctx.strokeStyle = '#0C4A6E';
      ctx.lineWidth = 2.5;
      roundRect(ctx, -42, -5, 84, 11, 5);
      ctx.fill();
      ctx.stroke();
      // Grip stripe
      ctx.fillStyle = '#E0F2FE';
      roundRect(ctx, -34, -2, 30, 5, 2.5);
      ctx.fill();
      // Bristles
      ctx.fillStyle = '#F8FAFC';
      roundRect(ctx, 18, -19, 24, 15, 3);
      ctx.fill();
      ctx.stroke();
      // Mint toothpaste swirl
      ctx.fillStyle = '#2DD4BF';
      ctx.beginPath();
      ctx.ellipse(30, -21, 13, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F0FDFA';
      ctx.beginPath();
      ctx.ellipse(27, -23, 8, 3, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Bubbles
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.5;
      [[-32, -26, 7], [38, -28, 6], [24, -4, 4]].forEach(([bx, by, br]) => {
        ctx.beginPath();
        ctx.arc(bx, by + Math.sin(t * 2 + bx) * 2, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    } else if (taskId === 'bath') {
      // Tile lines background
      ctx.strokeStyle = 'rgba(13,148,136,0.18)';
      ctx.lineWidth = 1.5;
      for (let gx = -50; gx <= 50; gx += 25) {
        ctx.beginPath(); ctx.moveTo(gx, -45); ctx.lineTo(gx, 45); ctx.stroke();
      }
      for (let gy = -40; gy <= 40; gy += 22) {
        ctx.beginPath(); ctx.moveTo(-60, gy); ctx.lineTo(60, gy); ctx.stroke();
      }
      // Shower pipe & head
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-48, -28);
      ctx.lineTo(-10, -28);
      ctx.quadraticCurveTo(6, -28, 6, -16);
      ctx.stroke();
      ctx.fillStyle = '#CBD5E1';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(22, -10);
      ctx.lineTo(14, -20);
      ctx.lineTo(-2, -20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Water streams
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([5, 5]);
      ctx.lineDashOffset = -t * 40;
      [-4, 2, 8, 14].forEach((sx) => {
        ctx.beginPath();
        ctx.moveTo(sx, -8);
        ctx.lineTo(sx + (sx - 5) * 0.5, 34);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Bathtub rim + foam bubbles
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 2.5;
      roundRect(ctx, -38, 22, 82, 22, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E0F2FE';
      [[-24, 22, 9], [-10, 19, 11], [6, 20, 10], [22, 21, 9], [34, 22, 7]].forEach(([fx, fy, fr]) => {
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
      });
      // Rubber ducky!
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#854D0E';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(-20, 12, 9, 6, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.arc(-14, 5, 5.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(-9, 5); ctx.lineTo(-4, 7); ctx.lineTo(-9, 8); ctx.closePath(); ctx.fill();
    } else if (taskId === 'ready') {
      // Hanger
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -34, 5, Math.PI, 0);
      ctx.lineTo(0, -27);
      ctx.moveTo(-26, -15);
      ctx.lineTo(0, -28);
      ctx.lineTo(26, -15);
      ctx.stroke();

      // Crisp College Polo/Shirt
      ctx.fillStyle = '#2563EB';
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-20, -18);
      ctx.lineTo(-42, -2);
      ctx.lineTo(-32, 12);
      ctx.lineTo(-20, 4);
      ctx.lineTo(-20, 32);
      ctx.lineTo(20, 32);
      ctx.lineTo(20, 4);
      ctx.lineTo(32, 12);
      ctx.lineTo(42, -2);
      ctx.lineTo(20, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // White collar
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.moveTo(-10, -18);
      ctx.lineTo(0, -6);
      ctx.lineTo(10, -18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Stripes / Tie accent
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-19, 10, 38, 5);

      // Mini backpack leaning beside
      ctx.fillStyle = '#EF4444';
      ctx.strokeStyle = '#7F1D1D';
      ctx.lineWidth = 2;
      roundRect(ctx, 18, 8, 28, 30, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#B91C1C';
      roundRect(ctx, 22, 20, 20, 13, 4);
      ctx.fill();
      ctx.stroke();

      // Sparkles
      ctx.fillStyle = '#F59E0B';
      [[-36, -24], [38, -22]].forEach(([sx, sy]) => {
        const s = 5 + Math.sin(t * 4 + sx) * 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy - s);
        ctx.lineTo(sx + s * 0.3, sy - s * 0.3);
        ctx.lineTo(sx + s, sy);
        ctx.lineTo(sx + s * 0.3, sy + s * 0.3);
        ctx.lineTo(sx, sy + s);
        ctx.lineTo(sx - s * 0.3, sy + s * 0.3);
        ctx.lineTo(sx - s, sy);
        ctx.lineTo(sx - s * 0.3, sy - s * 0.3);
        ctx.closePath();
        ctx.fill();
      });
    } else if (taskId === 'breakfast') {
      // Plate
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(-6, 16, 42, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(-6, 16, 33, 13, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Steaming Idli + Golden Toast
      ctx.fillStyle = '#FEF9C3';
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 2;
      roundRect(ctx, -34, 0, 28, 22, 5);
      ctx.fill();
      ctx.stroke();
      // Butter pat
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-25, 6, 10, 6);

      // Soft round idlis
      ctx.fillStyle = '#FFFBEB';
      ctx.strokeStyle = '#D6D3D1';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(2, 12, 13, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(12, 17, 13, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Chai cup
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2;
      roundRect(ctx, 26, -6, 22, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(48, 6, 6, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.fillStyle = '#92400E';
      ctx.beginPath(); ctx.ellipse(37, -5, 9, 3, 0, 0, Math.PI * 2); ctx.fill();

      // Rising steam curls
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const sx = i === 2 ? 37 : -20 + i * 24;
        const drift = Math.sin(t * 2.5 + i * 1.4) * 4;
        ctx.beginPath();
        ctx.moveTo(sx, -10);
        ctx.quadraticCurveTo(sx + drift, -20, sx - drift * 0.5, -30);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  return {
    drawCoin,
    drawEnergyDrink,
    drawTimeBonus,
    drawShield,
    roundRect,
    renderTaskIcon
  };
})();
