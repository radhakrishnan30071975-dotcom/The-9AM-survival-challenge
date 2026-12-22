// Detailed Cartoon Vehicles for "The 9 AM Survival Challenge"
// Perspective rear/front views matching Subway Surfers 2.5D road style

window.VehiclesArt = (() => {
  const { roundRect } = window.ObjectsArt;

  function drawShadow(ctx, w, h, alpha = 0.28) {
    ctx.fillStyle = `rgba(15, 23, 42, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, w * 0.56, h * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Indian Yellow-Green Auto-Rickshaw (rear view for player, front view for oncoming)
  function drawAuto(ctx, x, y, scale, options = {}) {
    const { isPlayer = false, isFront = false, tilt = 0, bounce = 0, headlight = false } = options;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(tilt);

    const w = 78;
    const h = 84;
    drawShadow(ctx, w, h, 0.32);

    ctx.translate(0, bounce);

    // Three wheels (rear two visible)
    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    roundRect(ctx, -w * 0.48, -22, 16, 24, 5);
    ctx.fill(); ctx.stroke();
    roundRect(ctx, w * 0.48 - 16, -22, 16, 24, 5);
    ctx.fill(); ctx.stroke();

    // Lower body (classic Indian green)
    const bodyGrad = ctx.createLinearGradient(-w / 2, -48, w / 2, -10);
    bodyGrad.addColorStop(0, '#15803D');
    bodyGrad.addColorStop(0.5, '#16A34A');
    bodyGrad.addColorStop(1, '#14532D');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#052E16';
    ctx.lineWidth = 2.6;
    roundRect(ctx, -w * 0.46, -48, w * 0.92, 36, 9);
    ctx.fill(); ctx.stroke();

    // Yellow stripe band
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(-w * 0.45, -48, w * 0.9, 14);
    ctx.strokeRect(-w * 0.45, -48, w * 0.9, 14);

    // Canopy / hood top (sunny yellow/black canvas)
    const roofGrad = ctx.createLinearGradient(-w / 2, -h, w / 2, -46);
    roofGrad.addColorStop(0, '#FEF08A');
    roofGrad.addColorStop(0.45, '#FACC15');
    roofGrad.addColorStop(1, '#CA8A04');
    ctx.fillStyle = roofGrad;
    ctx.strokeStyle = '#713F12';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-w * 0.46, -48);
    ctx.lineTo(-w * 0.42, -h + 12);
    ctx.quadraticCurveTo(0, -h - 4, w * 0.42, -h + 12);
    ctx.lineTo(w * 0.46, -48);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    if (isFront) {
      // Windshield
      ctx.fillStyle = '#7DD3FC';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2;
      roundRect(ctx, -w * 0.34, -h + 18, w * 0.68, 22, 6);
      ctx.fill(); ctx.stroke();
      // Glass reflection
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.moveTo(-w * 0.24, -h + 20);
      ctx.lineTo(-w * 0.1, -h + 20);
      ctx.lineTo(-w * 0.22, -h + 38);
      ctx.lineTo(-w * 0.3, -h + 38);
      ctx.closePath();
      ctx.fill();

      // Center front wheel
      ctx.fillStyle = '#1E293B';
      roundRect(ctx, -9, -18, 18, 22, 5);
      ctx.fill(); ctx.stroke();

      // Round headlight
      ctx.fillStyle = headlight ? '#FEF9C3' : '#FEF08A';
      ctx.strokeStyle = '#475569';
      ctx.beginPath();
      ctx.arc(0, -34, 8, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Side mirrors
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-w * 0.54, -h + 30, 8, 5);
      ctx.fillRect(w * 0.46, -h + 30, 8, 5);
    } else {
      // Rear vinyl window showing passenger/student silhouette
      ctx.fillStyle = '#1E293B';
      roundRect(ctx, -w * 0.34, -h + 18, w * 0.68, 22, 5);
      ctx.fill();
      // Driver/student inside
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(-10, -h + 31, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isPlayer ? '#F59E0B' : '#94A3B8';
      ctx.beginPath();
      ctx.arc(10, -h + 30, 7, 0, Math.PI * 2);
      ctx.fill();
      // Rear plastic curtain bars
      ctx.strokeStyle = '#EAB308';
      ctx.lineWidth = 2;
      ctx.strokeRect(-w * 0.34, -h + 18, w * 0.68, 22);

      // Tail lights
      ctx.fillStyle = '#EF4444';
      ctx.strokeStyle = '#7F1D1D';
      ctx.lineWidth = 1.6;
      roundRect(ctx, -w * 0.38, -28, 12, 8, 3);
      ctx.fill(); ctx.stroke();
      roundRect(ctx, w * 0.38 - 12, -28, 12, 8, 3);
      ctx.fill(); ctx.stroke();

      // Yellow license plate
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 1.5;
      roundRect(ctx, -18, -28, 36, 11, 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 7px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('KA 01', 0, -22);
    }

    // Black canvas roof accent
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.moveTo(-w * 0.38, -h + 12);
    ctx.quadraticCurveTo(0, -h - 2, w * 0.38, -h + 12);
    ctx.lineTo(w * 0.38, -h + 18);
    ctx.lineTo(-w * 0.38, -h + 18);
    ctx.closePath();
    ctx.fill();

    // Bumper
    ctx.fillStyle = '#334155';
    roundRect(ctx, -w * 0.48, -14, w * 0.96, 6, 3);
    ctx.fill();

    ctx.restore();
  }

  // Indian City Bus (tall, vibrant red/blue)
  function drawBus(ctx, x, y, scale, options = {}) {
    const { isFront = true, color = '#DC2626', stripe = '#FACC15', tilt = 0, bounce = 0, label = 'CITY BUS' } = options;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(tilt);

    const w = 104;
    const h = 118;
    drawShadow(ctx, w * 1.05, h, 0.36);
    ctx.translate(0, bounce);

    // Wheels
    ctx.fillStyle = '#0F172A';
    roundRect(ctx, -w * 0.47, -24, 19, 26, 5);
    ctx.fill();
    roundRect(ctx, w * 0.47 - 19, -24, 19, 26, 5);
    ctx.fill();

    // Main body
    const bodyGrad = ctx.createLinearGradient(-w / 2, -h, w / 2, 0);
    bodyGrad.addColorStop(0, lighten(color, 18));
    bodyGrad.addColorStop(0.5, color);
    bodyGrad.addColorStop(1, darken(color, 25));
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.8;
    roundRect(ctx, -w / 2, -h, w, h - 10, 14);
    ctx.fill(); ctx.stroke();

    // Cream upper section
    ctx.fillStyle = '#FEF3C7';
    roundRect(ctx, -w / 2 + 2, -h + 4, w - 4, h * 0.52, 10);
    ctx.fill();

    // Racing stripe
    ctx.fillStyle = stripe;
    ctx.fillRect(-w / 2 + 2, -h * 0.48, w - 4, 10);

    // Destination LED board
    ctx.fillStyle = '#0F172A';
    roundRect(ctx, -w * 0.36, -h + 10, w * 0.72, 15, 4);
    ctx.fill();
    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 9px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, -h + 18);

    // Huge windshield / rear glass
    const glassGrad = ctx.createLinearGradient(0, -h + 28, 0, -h + 62);
    glassGrad.addColorStop(0, '#0EA5E9');
    glassGrad.addColorStop(0.45, '#7DD3FC');
    glassGrad.addColorStop(1, '#0369A1');
    ctx.fillStyle = glassGrad;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.2;
    roundRect(ctx, -w * 0.42, -h + 29, w * 0.84, 34, 6);
    ctx.fill(); ctx.stroke();

    // Divider bar
    if (isFront) {
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -h + 29);
      ctx.lineTo(0, -h + 63);
      ctx.stroke();

      // Side wing mirrors
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-w / 2 - 9, -h + 36, 9, 18);
      ctx.fillRect(w / 2, -h + 36, 9, 18);

      // Headlights
      ctx.fillStyle = '#FEF9C3';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      roundRect(ctx, -w * 0.42, -36, 18, 12, 4);
      ctx.fill(); ctx.stroke();
      roundRect(ctx, w * 0.42 - 18, -36, 18, 12, 4);
      ctx.fill(); ctx.stroke();

      // Front grille
      ctx.fillStyle = '#1E293B';
      roundRect(ctx, -18, -36, 36, 14, 3);
      ctx.fill();
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.5;
      for (let gy = -32; gy <= -25; gy += 4) {
        ctx.beginPath(); ctx.moveTo(-14, gy); ctx.lineTo(14, gy); ctx.stroke();
      }
    } else {
      // Rear window showing visible Bus Driver + Student passenger inside when player-guided!
      ctx.fillStyle = '#0F172A';
      if (options.isPlayer) {
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath(); ctx.arc(-20, -h + 48, 7, 0, Math.PI * 2); ctx.fill(); // Driver silhouette
        ctx.fillStyle = '#FACC15';
        ctx.beginPath(); ctx.arc(18, -h + 47, 8, 0, Math.PI * 2); ctx.fill(); // Student passenger
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(-30, -h + 54, 20, 9);
        ctx.fillStyle = '#2563EB';
        ctx.fillRect(8, -h + 54, 20, 9);
      }
      // Rear tail lights
      ctx.fillStyle = '#EF4444';
      roundRect(ctx, -w * 0.42, -40, 16, 18, 3);
      ctx.fill();
      roundRect(ctx, w * 0.42 - 16, -40, 16, 18, 3);
      ctx.fill();
      // Amber turn signal
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(-w * 0.42, -40, 16, 6);
      ctx.fillRect(w * 0.42 - 16, -40, 16, 6);
    }

    // Windshield shine
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, -h + 31);
    ctx.lineTo(-w * 0.2, -h + 31);
    ctx.lineTo(-w * 0.32, -h + 61);
    ctx.lineTo(-w * 0.4, -h + 61);
    ctx.closePath();
    ctx.fill();

    // Bumper
    ctx.fillStyle = '#334155';
    roundRect(ctx, -w * 0.51, -18, w * 1.02, 10, 4);
    ctx.fill();

    ctx.restore();
  }

  // Colorful Hatchback / Sedan Car
  function drawCar(ctx, x, y, scale, options = {}) {
    const { isFront = true, color = '#3B82F6', tilt = 0, bounce = 0, parked = false } = options;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(tilt);

    const w = 86;
    const h = 64;
    drawShadow(ctx, w * 1.05, h * 1.1, 0.32);
    ctx.translate(0, bounce);

    // Wheels
    ctx.fillStyle = '#0F172A';
    roundRect(ctx, -w * 0.45, -18, 17, 20, 5);
    ctx.fill();
    roundRect(ctx, w * 0.45 - 17, -18, 17, 20, 5);
    ctx.fill();

    // Cabin / roof
    ctx.fillStyle = lighten(color, 12);
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-w * 0.39, -36);
    ctx.lineTo(-w * 0.3, -h);
    ctx.quadraticCurveTo(0, -h - 6, w * 0.3, -h);
    ctx.lineTo(w * 0.39, -36);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Lower body / hood
    const grad = ctx.createLinearGradient(-w / 2, -40, w / 2, -8);
    grad.addColorStop(0, lighten(color, 18));
    grad.addColorStop(0.5, color);
    grad.addColorStop(1, darken(color, 22));
    ctx.fillStyle = grad;
    roundRect(ctx, -w / 2, -40, w, 30, 10);
    ctx.fill(); ctx.stroke();

    // Windshield
    const wGrad = ctx.createLinearGradient(0, -h + 4, 0, -37);
    wGrad.addColorStop(0, '#0284C7');
    wGrad.addColorStop(0.5, '#BAE6FD');
    wGrad.addColorStop(1, '#38BDF8');
    ctx.fillStyle = wGrad;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-w * 0.33, -38);
    ctx.lineTo(-w * 0.25, -h + 7);
    ctx.lineTo(w * 0.25, -h + 7);
    ctx.lineTo(w * 0.33, -38);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Reflection streak
    ctx.fillStyle = 'rgba(255,255,255,0.48)';
    ctx.beginPath();
    ctx.moveTo(-w * 0.22, -h + 9);
    ctx.lineTo(-w * 0.12, -h + 9);
    ctx.lineTo(-w * 0.22, -40);
    ctx.lineTo(-w * 0.28, -40);
    ctx.closePath();
    ctx.fill();

    // Side mirrors
    ctx.fillStyle = color;
    roundRect(ctx, -w * 0.56, -44, 11, 7, 3);
    ctx.fill(); ctx.stroke();
    roundRect(ctx, w * 0.45, -44, 11, 7, 3);
    ctx.fill(); ctx.stroke();

    if (isFront) {
      // Headlights
      ctx.fillStyle = parked ? '#E2E8F0' : '#FEF9C3';
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.6;
      roundRect(ctx, -w * 0.44, -31, 18, 9, 4);
      ctx.fill(); ctx.stroke();
      roundRect(ctx, w * 0.44 - 18, -31, 18, 9, 4);
      ctx.fill(); ctx.stroke();

      // Grille
      ctx.fillStyle = '#0F172A';
      roundRect(ctx, -18, -28, 36, 11, 3);
      ctx.fill();
    } else {
      // Tail lights
      ctx.fillStyle = parked ? '#991B1B' : '#EF4444';
      roundRect(ctx, -w * 0.44, -31, 18, 9, 3);
      ctx.fill();
      roundRect(ctx, w * 0.44 - 18, -31, 18, 9, 3);
      ctx.fill();
      // Plate
      ctx.fillStyle = '#F8FAFC';
      ctx.strokeStyle = '#1E293B';
      roundRect(ctx, -16, -24, 32, 9, 2);
      ctx.fill(); ctx.stroke();
    }

    // Parked hazard blink indicator
    if (parked && Math.sin(performance.now() * 0.012) > 0) {
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath(); ctx.arc(-w * 0.42, -31, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(w * 0.42, -31, 4.5, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
  }

  // Commuter Motorcycle / Bike (used for player rear view & side icons)
  function drawBikeFrame(ctx, x, y, scale, options = {}) {
    const { color = '#E11D48', tilt = 0, bounce = 0, isSliding = false } = options;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(tilt);

    drawShadow(ctx, 42, 70, 0.34);
    ctx.translate(0, bounce);

    // Wide rear tire
    ctx.fillStyle = '#0F172A';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    roundRect(ctx, -10, -28, 20, 30, 8);
    ctx.fill(); ctx.stroke();

    // Exhaust pipe
    ctx.fillStyle = '#94A3B8';
    ctx.strokeStyle = '#334155';
    roundRect(ctx, 11, -24, 9, 18, 4);
    ctx.fill(); ctx.stroke();

    // Mudguard & rear fender
    ctx.fillStyle = color;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-16, -34);
    ctx.lineTo(-10, -52);
    ctx.lineTo(10, -52);
    ctx.lineTo(16, -34);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Seat
    ctx.fillStyle = '#1E293B';
    roundRect(ctx, -14, -56, 28, 12, 5);
    ctx.fill();

    // Handlebars visible wide
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-28, isSliding ? -56 : -68);
    ctx.lineTo(28, isSliding ? -56 : -68);
    ctx.stroke();

    // Tail lamp
    ctx.fillStyle = '#EF4444';
    ctx.shadowColor = '#EF4444';
    ctx.shadowBlur = 8;
    roundRect(ctx, -10, -40, 20, 7, 3);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Indicators
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath(); ctx.arc(-18, -36, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(18, -36, 3.5, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  // Bicycle (rear view for player)
  function drawBicycleFrame(ctx, x, y, scale, options = {}) {
    const { color = '#0EA5E9', tilt = 0, bounce = 0 } = options;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(tilt);

    drawShadow(ctx, 28, 56, 0.25);
    ctx.translate(0, bounce);

    // Thin rear wheel
    ctx.fillStyle = '#1E293B';
    roundRect(ctx, -5, -34, 10, 36, 5);
    ctx.fill();

    // Frame tube
    ctx.strokeStyle = color;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -24);
    ctx.lineTo(0, -48);
    ctx.lineTo(10, -24);
    ctx.stroke();

    // Rack / mudguard
    ctx.fillStyle = '#64748B';
    roundRect(ctx, -8, -42, 16, 5, 2);
    ctx.fill();

    // Reflector
    ctx.fillStyle = '#EF4444';
    ctx.beginPath(); ctx.arc(0, -39, 3.2, 0, Math.PI * 2); ctx.fill();

    // Seat
    ctx.fillStyle = '#451A03';
    roundRect(ctx, -9, -54, 18, 7, 3);
    ctx.fill();

    // Handlebars
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-24, -66);
    ctx.lineTo(24, -66);
    ctx.stroke();
    // Rubber grips
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-26, -66); ctx.lineTo(-19, -66); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(19, -66); ctx.lineTo(26, -66); ctx.stroke();

    // Brass bell
    ctx.fillStyle = '#FACC15';
    ctx.beginPath(); ctx.arc(-14, -69, 3.5, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  // Mini side-view illustrations for Transport Selection cards
  function renderTransportCardArt(canvas, id, t = 0) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Scenic backdrop
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#BAE6FD');
    bg.addColorStop(0.68, '#FEF9C3');
    bg.addColorStop(0.68, '#64748B');
    bg.addColorStop(1, '#475569');
    ctx.fillStyle = bg;
    roundRect(ctx, 0, 0, w, h, 14);
    ctx.fill();

    // Moving dashed road line
    ctx.strokeStyle = '#FEF08A';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([12, 10]);
    ctx.lineDashOffset = t * (id === 'bike' ? 95 : id === 'auto' ? 70 : id === 'bus' ? 50 : id === 'bicycle' ? 42 : 22);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.84);
    ctx.lineTo(w, h * 0.84);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.save();
    ctx.translate(w / 2, h * 0.72);
    const bounce = Math.abs(Math.sin(t * (id === 'walk' ? 7 : 5))) * (id === 'walk' ? -3 : -2);

    if (id === 'walk') {
      const s = Math.sin(t * 7);
      // Legs
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-2, -16); ctx.lineTo(-2 + s * 13, 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2, -16); ctx.lineTo(2 - s * 13, 4); ctx.stroke();
      // Shoes
      ctx.fillStyle = '#EF4444';
      ctx.beginPath(); ctx.ellipse(-2 + s * 13 + 3, 5, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(2 - s * 13 + 3, 5, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
      // Backpack
      ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#7F1D1D'; ctx.lineWidth = 2;
      roundRect(ctx, -20, -40 + bounce, 14, 24, 5); ctx.fill(); ctx.stroke();
      // Torso
      ctx.fillStyle = '#2563EB'; ctx.strokeStyle = '#1E3A8A';
      roundRect(ctx, -10, -42 + bounce, 20, 28, 7); ctx.fill(); ctx.stroke();
      // Arm
      ctx.strokeStyle = '#D99B6C'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(0, -36 + bounce); ctx.lineTo(-s * 11, -20 + bounce); ctx.stroke();
      // Head
      ctx.fillStyle = '#D99B6C'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(1, -54 + bounce, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Hair
      ctx.fillStyle = '#1E1B18';
      ctx.beginPath(); ctx.arc(0, -58 + bounce, 12, Math.PI * 0.9, Math.PI * 2.08); ctx.fill();
    } else if (id === 'bicycle') {
      const wheelRot = t * 6;
      // Two spoked wheels
      [-26, 26].forEach((wx) => {
        ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(wx, -8, 16, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
        for (let a = 0; a < 4; a++) {
          const ang = wheelRot + a * Math.PI / 4;
          ctx.beginPath();
          ctx.moveTo(wx + Math.cos(ang) * 14, -8 + Math.sin(ang) * 14);
          ctx.lineTo(wx - Math.cos(ang) * 14, -8 - Math.sin(ang) * 14);
          ctx.stroke();
        }
      });
      // Frame
      ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-26, -8); ctx.lineTo(-8, -28); ctx.lineTo(18, -28); ctx.lineTo(26, -8);
      ctx.moveTo(-8, -28); ctx.lineTo(0, -8); ctx.lineTo(18, -28);
      ctx.stroke();
      // Rider
      ctx.fillStyle = '#2563EB'; ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(-4, -44 + bounce, 12, 16, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#D99B6C'; ctx.strokeStyle = '#78350F';
      ctx.beginPath(); ctx.arc(3, -62 + bounce, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E1B18';
      ctx.beginPath(); ctx.arc(2, -65 + bounce, 10, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
    } else if (id === 'bus') {
      // Long side-view city bus
      ctx.fillStyle = '#DC2626'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2.4;
      roundRect(ctx, -56, -54 + bounce * 0.5, 112, 46, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FEF3C7';
      roundRect(ctx, -54, -52 + bounce * 0.5, 108, 26, 6); ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-55, -28 + bounce * 0.5, 110, 6);
      // Windows
      ctx.fillStyle = '#38BDF8';
      for (let bx = -46; bx <= 30; bx += 24) {
        roundRect(ctx, bx, -46 + bounce * 0.5, 19, 15, 3); ctx.fill(); ctx.stroke();
      }
      // Wheels
      [-32, 32].forEach((wx) => {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath(); ctx.arc(wx, -6, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#CBD5E1';
        ctx.beginPath(); ctx.arc(wx, -6, 5, 0, Math.PI * 2); ctx.fill();
      });
    } else if (id === 'auto') {
      // Side view Indian yellow-green auto
      ctx.fillStyle = '#16A34A'; ctx.strokeStyle = '#052E16'; ctx.lineWidth = 2.2;
      roundRect(ctx, -38, -32 + bounce * 0.6, 76, 22, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#713F12';
      ctx.beginPath();
      ctx.moveTo(-36, -32 + bounce * 0.6);
      ctx.lineTo(-30, -56 + bounce * 0.6);
      ctx.quadraticCurveTo(4, -64 + bounce * 0.6, 28, -50 + bounce * 0.6);
      ctx.lineTo(36, -32 + bounce * 0.6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Open cabin
      ctx.fillStyle = '#1E293B';
      roundRect(ctx, -18, -49 + bounce * 0.6, 30, 18, 4); ctx.fill();
      // Wheels
      [-22, 24].forEach((wx) => {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath(); ctx.arc(wx, -6, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#CBD5E1';
        ctx.beginPath(); ctx.arc(wx, -6, 3.5, 0, Math.PI * 2); ctx.fill();
      });
    } else if (id === 'bike') {
      // Sporty commuter bike side view
      [-28, 28].forEach((wx) => {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath(); ctx.arc(wx, -8, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E11D48';
        ctx.beginPath(); ctx.arc(wx, -8, 7, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = '#E11D48'; ctx.strokeStyle = '#881337'; ctx.lineWidth = 2;
      roundRect(ctx, -26, -32 + bounce * 0.5, 50, 16, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E293B';
      roundRect(ctx, -22, -36 + bounce * 0.5, 28, 8, 3); ctx.fill();
      // Rider leaning forward with helmet!
      ctx.fillStyle = '#2563EB'; ctx.strokeStyle = '#1E3A8A';
      ctx.beginPath(); ctx.ellipse(-4, -48 + bounce * 0.6, 13, 15, 0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#7F1D1D';
      ctx.beginPath(); ctx.arc(8, -64 + bounce * 0.6, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A';
      roundRect(ctx, 11, -67 + bounce * 0.6, 9, 6, 2); ctx.fill();
      // Speed lines
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-58, -46); ctx.lineTo(-42, -46); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-54, -36); ctx.lineTo(-36, -36); ctx.stroke();
    }
    ctx.restore();
  }

  function clamp(v) { return Math.max(0, Math.min(255, v)); }
  function lighten(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    return `rgb(${clamp((n >> 16) + amt)}, ${clamp(((n >> 8) & 255) + amt)}, ${clamp((n & 255) + amt)})`;
  }
  function darken(hex, amt) { return lighten(hex, -amt); }

  return {
    drawAuto,
    drawBus,
    drawCar,
    drawBikeFrame,
    drawBicycleFrame,
    renderTransportCardArt
  };
})();
