// Detailed Realistic Cartoon Environments for "The 9 AM Survival Challenge"
// 1. Start Morning Panorama   2. Bedroom Interior   3. Top-Down Route Map
// 4. 2.5D Subway-Surfers Road 5. College Arrival Gate & Campus

window.BackgroundsArt = (() => {
  const { roundRect } = window.ObjectsArt;

  function drawSky(ctx, w, h, t, mood = 'morning', horizonRatio = 0.42) {
    const horizonY = h * horizonRatio;
    const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
    if (mood === 'missed') {
      sky.addColorStop(0, '#64748B');
      sky.addColorStop(0.6, '#94A3B8');
      sky.addColorStop(1, '#CBD5E1');
    } else if (mood === 'late') {
      sky.addColorStop(0, '#38BDF8');
      sky.addColorStop(0.55, '#FDBA74');
      sky.addColorStop(1, '#FED7AA');
    } else {
      sky.addColorStop(0, '#0EA5E9');
      sky.addColorStop(0.45, '#7DD3FC');
      sky.addColorStop(0.82, '#FEF08A');
      sky.addColorStop(1, '#FDE68A');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizonY + 8);

    // Radiant Morning Sun
    if (mood !== 'missed') {
      const sunX = w * 0.78;
      const sunY = horizonY * 0.42;
      const sunR = Math.min(w, h) * 0.068;
      const halo = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 3.8);
      halo.addColorStop(0, 'rgba(255,251,235,0.95)');
      halo.addColorStop(0.28, 'rgba(254,240,138,0.52)');
      halo.addColorStop(1, 'rgba(253,224,71,0)');
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(sunX, sunY, sunR * 3.8, 0, Math.PI * 2); ctx.fill();

      // Subtle rotating sunbeams
      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(t * 0.04);
      ctx.fillStyle = 'rgba(255,255,220,0.09)';
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-sunR * 0.35, -sunR * 5);
        ctx.lineTo(sunR * 0.35, -sunR * 5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      ctx.fillStyle = '#FEF9C3';
      ctx.beginPath(); ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2); ctx.fill();
    }

    // Fluffy Drifting Clouds
    const cloudCount = 6;
    for (let i = 0; i < cloudCount; i++) {
      const speed = 10 + (i % 3) * 6;
      const cx = ((i * w * 0.22 + t * speed) % (w + 260)) - 130;
      const cy = horizonY * (0.16 + (i % 3) * 0.16);
      const sc = 0.72 + (i % 3) * 0.24;
      drawCloud(ctx, cx, cy, sc, mood === 'missed' ? '#E2E8F0' : '#FFFFFF');
    }

    // Flying Morning Birds
    if (mood !== 'missed') {
      ctx.strokeStyle = 'rgba(30,41,59,0.68)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      for (let b = 0; b < 5; b++) {
        const bx = ((b * 180 + t * (28 + b * 4)) % (w + 120)) - 60;
        const by = horizonY * (0.2 + (b % 3) * 0.12) + Math.sin(t * 2 + b) * 6;
        const flap = Math.sin(t * 8 + b * 1.3) * 5;
        ctx.beginPath();
        ctx.moveTo(bx - 9, by + flap);
        ctx.quadraticCurveTo(bx - 4, by - 5, bx, by);
        ctx.quadraticCurveTo(bx + 4, by - 5, bx + 9, by + flap);
        ctx.stroke();
      }
    }
  }

  function drawCloud(ctx, x, y, scale, color = '#FFFFFF') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.arc(28, -8, 32, 0, Math.PI * 2);
    ctx.arc(62, -2, 26, 0, Math.PI * 2);
    ctx.arc(84, 8, 18, 0, Math.PI * 2);
    ctx.arc(-22, 8, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-22, 6, 106, 20);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Stylized Neem / Mango tree
  function drawCartoonTree(ctx, x, y, scale, sway = 0, foliageColor = '#16A34A') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Trunk
    ctx.fillStyle = '#78350F';
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(-5, -52);
    ctx.lineTo(5, -52);
    ctx.lineTo(8, 0);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Swaying canopy
    ctx.translate(sway, -62);
    ctx.fillStyle = '#15803D';
    ctx.beginPath(); ctx.arc(-22, 6, 22, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(22, 6, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = foliageColor;
    ctx.beginPath(); ctx.arc(0, -10, 30, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-18, -2, 20, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(18, -2, 20, 0, Math.PI * 2); ctx.fill();
    // Sunlit highlight puffs
    ctx.fillStyle = '#4ADE80';
    ctx.beginPath(); ctx.arc(-10, -18, 13, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(10, -12, 11, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  // Tall Coconut Palm Tree
  function drawPalmTree(ctx, x, y, scale, sway = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    // Curved trunk
    ctx.strokeStyle = '#92400E';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(10, -52, sway * 1.4 + 4, -104);
    ctx.stroke();
    ctx.translate(sway * 1.4 + 4, -104);
    // Fronds
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate(-Math.PI * 0.9 + i * 0.68 + Math.sin(sway * 0.1 + i) * 0.04);
      ctx.fillStyle = i % 2 === 0 ? '#16A34A' : '#22C55E';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(24, -16, 48, 8);
      ctx.quadraticCurveTo(22, 0, 0, 0);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // =========================================================================
  // 1. FRONT PAGE — ANIMATED MORNING INDIAN NEIGHBORHOOD (ZERO TEXT!)
  // =========================================================================
  function drawStartMorning(ctx, w, h, t) {
    drawSky(ctx, w, h, t, 'morning', 0.56);
    const groundY = h * 0.56;

    // Distant golden hills & city skyline
    ctx.fillStyle = '#93C5FD';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    for (let x = 0; x <= w; x += 60) {
      ctx.lineTo(x, groundY - 22 - Math.sin(x * 0.008) * 24 - Math.cos(x * 0.003) * 14);
    }
    ctx.lineTo(w, groundY);
    ctx.closePath();
    ctx.fill();

    // Distant College Clock Tower silhouette on horizon
    const towerX = w * 0.5;
    ctx.fillStyle = '#60A5FA';
    ctx.fillRect(towerX - 28, groundY - 88, 56, 88);
    ctx.beginPath();
    ctx.moveTo(towerX - 34, groundY - 88);
    ctx.lineTo(towerX, groundY - 126);
    ctx.lineTo(towerX + 34, groundY - 88);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FEF9C3';
    ctx.beginPath(); ctx.arc(towerX, groundY - 62, 11, 0, Math.PI * 2); ctx.fill();

    // Colorful Row of Indian Houses & Apartments
    const housePalette = [
      { wall: '#FDE68A', trim: '#D97706', roof: '#B45309', w: 120, h: 125 },
      { wall: '#FBCFE8', trim: '#DB2777', roof: '#9D174D', w: 105, h: 148 },
      { wall: '#BAE6FD', trim: '#0284C7', roof: '#075985', w: 130, h: 112 },
      { wall: '#BBF7D0', trim: '#16A34A', roof: '#166534', w: 115, h: 138 },
      { wall: '#FED7AA', trim: '#EA580C', roof: '#9A3412', w: 125, h: 120 }
    ];
    let hx = -20;
    let idx = 0;
    while (hx < w + 80) {
      const hp = housePalette[idx % housePalette.length];
      const hw = hp.w;
      const hh = hp.h;
      const topY = groundY + 18 - hh;
      // Main house wall
      ctx.fillStyle = hp.wall;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.fillRect(hx, topY, hw, hh);
      ctx.strokeRect(hx, topY, hw, hh);
      // Terrace parapet
      ctx.fillStyle = hp.trim;
      ctx.fillRect(hx - 4, topY - 10, hw + 8, 12);
      ctx.strokeRect(hx - 4, topY - 10, hw + 8, 12);
      // Overhead water tank
      if (idx % 2 === 0) {
        ctx.fillStyle = '#1E293B';
        roundRect(ctx, hx + hw * 0.62, topY - 30, 22, 20, 4);
        ctx.fill();
      }
      // Windows with warm sunlit glow
      ctx.fillStyle = '#38BDF8';
      for (let wy = topY + 20; wy < groundY - 22; wy += 36) {
        for (let wx = hx + 16; wx < hx + hw - 28; wx += 36) {
          ctx.fillRect(wx, wy, 20, 22);
          ctx.strokeStyle = '#475569';
          ctx.strokeRect(wx, wy, 20, 22);
          // Balcony railing
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(wx - 3, wy + 18, 26, 4);
          ctx.fillStyle = '#38BDF8';
        }
      }
      hx += hw + 4;
      idx++;
    }

    // Lush lawn/sidewalk strip
    ctx.fillStyle = '#4ADE80';
    ctx.fillRect(0, groundY + 16, w, 34);
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(0, groundY + 46, w, 24);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, groundY + 70); ctx.lineTo(w, groundY + 70); ctx.stroke();

    // Trees swaying gently along street
    for (let tx = 40; tx < w; tx += 190) {
      const sway = Math.sin(t * 1.4 + tx * 0.02) * 3;
      if ((Math.floor(tx / 190)) % 2 === 0) {
        drawCartoonTree(ctx, tx, groundY + 48, 0.92, sway);
      } else {
        drawPalmTree(ctx, tx, groundY + 50, 0.95, sway);
      }
    }

    // Warm asphalt road at bottom
    const roadTop = groundY + 70;
    const roadGrad = ctx.createLinearGradient(0, roadTop, 0, h);
    roadGrad.addColorStop(0, '#475569');
    roadGrad.addColorStop(1, '#1E293B');
    ctx.fillStyle = roadGrad;
    ctx.fillRect(0, roadTop, w, h - roadTop);

    // Road center yellow dashed line
    const midRoadY = roadTop + (h - roadTop) * 0.48;
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 6;
    ctx.setLineDash([42, 34]);
    ctx.lineDashOffset = t * 35;
    ctx.beginPath(); ctx.moveTo(0, midRoadY); ctx.lineTo(w, midRoadY); ctx.stroke();
    ctx.setLineDash([]);

    // Live animated background vehicles cruising across morning road
    const autoX = ((t * 95) % (w + 260)) - 130;
    window.VehiclesArt.drawAuto(ctx, autoX, midRoadY - 4, 0.9, { isFront: true, bounce: Math.sin(t * 18) * 1.2 });

    const busX = w + 180 - ((t * 68) % (w + 360));
    window.VehiclesArt.drawBus(ctx, busX, h - 24, 0.72, { isFront: true, color: '#DC2626', bounce: Math.sin(t * 12) * 1 });

    // Gentle sunlit golden vignette framing center START button
    const vig = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.16, w / 2, h / 2, Math.max(w, h) * 0.72);
    vig.addColorStop(0, 'rgba(255,251,235,0.12)');
    vig.addColorStop(1, 'rgba(15,23,42,0.18)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
  }

  // =========================================================================
  // 2. SCENE 1 & 2 — DETAILED CARTOON BEDROOM INTERIOR
  // =========================================================================
  function drawBedroom(ctx, w, h, t, state = {}) {
    const {
      alarmRinging = true,
      clockText = '8:00 AM',
      wakeProgress = 0, // 0 sleeping, 0..1 waking animation, 1+ standing in Scene 2
      isDressed = false,
      taskAction = 'idle', // 'idle', 'brush', 'bath', 'ready', 'breakfast'
      taskProgress = 0,
      showBedClickHint = false
    } = state;

    const floorY = h * 0.72;
    // Warm sunlit cream walls
    const wallGrad = ctx.createLinearGradient(0, 0, 0, floorY);
    wallGrad.addColorStop(0, '#FEF3C7');
    wallGrad.addColorStop(1, '#FDE68A');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, w, floorY);

    // Subtle striped wallpaper texture
    ctx.fillStyle = 'rgba(217,119,6,0.05)';
    for (let sx = 0; sx < w; sx += 44) {
      ctx.fillRect(sx, 0, 22, floorY);
    }

    // Wooden baseboard
    ctx.fillStyle = '#B45309';
    ctx.fillRect(0, floorY - 16, w, 16);

    // Warm wooden floor planks
    const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
    floorGrad.addColorStop(0, '#D97706');
    floorGrad.addColorStop(1, '#92400E');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, floorY, w, h - floorY);
    ctx.strokeStyle = 'rgba(69,26,3,0.28)';
    ctx.lineWidth = 2;
    for (let fy = floorY + 28; fy < h; fy += 34) {
      ctx.beginPath(); ctx.moveTo(0, fy); ctx.lineTo(w, fy); ctx.stroke();
    }

    // Cozy oval floor rug
    ctx.fillStyle = '#0EA5E9';
    ctx.strokeStyle = '#0369A1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(w * 0.45, floorY + (h - floorY) * 0.46, Math.min(w * 0.28, 260), Math.min(h * 0.1, 62), 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(w * 0.45, floorY + (h - floorY) * 0.46, Math.min(w * 0.22, 200), Math.min(h * 0.072, 42), 0, 0, Math.PI * 2);
    ctx.stroke();

    // Ceiling Fan (gently spinning!)
    ctx.save();
    ctx.translate(w * 0.5, 0);
    ctx.fillStyle = '#64748B';
    ctx.fillRect(-4, 0, 8, 34);
    ctx.fillStyle = '#E2E8F0';
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 36, 22, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const bladeStretch = Math.cos(t * 6.5);
    ctx.fillStyle = '#CBD5E1';
    ctx.beginPath(); ctx.ellipse(-55 * bladeStretch, 36, Math.abs(55 * bladeStretch) + 8, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(55 * bladeStretch, 36, Math.abs(55 * bladeStretch) + 8, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // ---- SUNLIT WINDOW ----
    const winW = Math.min(220, w * 0.22);
    const winH = Math.min(200, h * 0.30);
    const winX = w * 0.40 - winW / 2;
    const winY = h * 0.14;
    ctx.save();
    roundRect(ctx, winX, winY, winW, winH, 8);
    ctx.clip();
    // Bright outdoor sky
    const wSky = ctx.createLinearGradient(0, winY, 0, winY + winH);
    wSky.addColorStop(0, '#38BDF8');
    wSky.addColorStop(1, '#FEF08A');
    ctx.fillStyle = wSky;
    ctx.fillRect(winX, winY, winW, winH);
    // Moving clouds through window
    drawCloud(ctx, winX + ((t * 14) % (winW + 80)) - 40, winY + winH * 0.32, 0.38);
    // Morning tree outside window
    drawCartoonTree(ctx, winX + winW * 0.78, winY + winH + 18, 0.75, Math.sin(t * 1.5) * 2.5);
    ctx.restore();
    // Window frame & mullions
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 10;
    roundRect(ctx, winX, winY, winW, winH, 8);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(winX + winW / 2, winY); ctx.lineTo(winX + winW / 2, winY + winH);
    ctx.moveTo(winX, winY + winH * 0.55); ctx.lineTo(winX + winW, winY + winH * 0.55);
    ctx.stroke();
    // Gently swaying curtains
    const cSway = Math.sin(t * 1.8) * 6;
    ctx.fillStyle = 'rgba(244,63,94,0.72)';
    ctx.beginPath();
    ctx.moveTo(winX - 18, winY - 10);
    ctx.lineTo(winX + 26, winY - 10);
    ctx.quadraticCurveTo(winX + 14 + cSway, winY + winH * 0.6, winX + 34 + cSway, winY + winH + 22);
    ctx.lineTo(winX - 16, winY + winH + 22);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(winX + winW + 18, winY - 10);
    ctx.lineTo(winX + winW - 26, winY - 10);
    ctx.quadraticCurveTo(winX + winW - 14 - cSway, winY + winH * 0.6, winX + winW - 34 - cSway, winY + winH + 22);
    ctx.lineTo(winX + winW + 16, winY + winH + 22);
    ctx.closePath(); ctx.fill();

    // Morning Sunbeam Slant across room!
    ctx.save();
    ctx.fillStyle = 'rgba(254,249,195,0.22)';
    ctx.beginPath();
    ctx.moveTo(winX, winY + winH);
    ctx.lineTo(winX + winW, winY + winH);
    ctx.lineTo(winX + winW + 180, h);
    ctx.lineTo(winX - 40, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // ---- WALL CLOCK (shows live game time!) ----
    const wcX = w * 0.64;
    const wcY = h * 0.19;
    ctx.save();
    ctx.translate(wcX, wcY);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Tick marks
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26); ctx.lineTo(Math.cos(a) * 30, Math.sin(a) * 30); ctx.stroke();
    }
    // Parse clock text like "8:15 AM"
    const mMatch = clockText.match(/(\d+):(\d+)/);
    const hrs = mMatch ? parseInt(mMatch[1], 10) : 8;
    const mins = mMatch ? parseInt(mMatch[2], 10) : 0;
    const minAng = (mins / 60) * Math.PI * 2 - Math.PI / 2;
    const hrAng = (((hrs % 12) + mins / 60) / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(hrAng) * 16, Math.sin(hrAng) * 16); ctx.stroke();
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(minAng) * 24, Math.sin(minAng) * 24); ctx.stroke();
    ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // ---- WOODEN CUPBOARD (left wall) ----
    const cupW = Math.min(138, w * 0.14);
    const cupH = Math.min(265, h * 0.42);
    const cupX = Math.max(16, w * 0.04);
    const cupY = floorY - cupH + 10;
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 3;
    roundRect(ctx, cupX, cupY, cupW, cupH, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#D97706';
    roundRect(ctx, cupX + 8, cupY + 12, cupW / 2 - 12, cupH - 24, 4); ctx.fill(); ctx.stroke();
    roundRect(ctx, cupX + cupW / 2 + 4, cupY + 12, cupW / 2 - 12, cupH - 24, 4); ctx.fill(); ctx.stroke();
    // Brass handles
    ctx.fillStyle = '#FACC15';
    ctx.beginPath(); ctx.arc(cupX + cupW / 2 - 12, cupY + cupH * 0.52, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cupX + cupW / 2 + 12, cupY + cupH * 0.52, 4.5, 0, Math.PI * 2); ctx.fill();
    // Folded clothes neatly peeking/draped on cupboard top
    ctx.fillStyle = '#3B82F6';
    roundRect(ctx, cupX + 18, cupY - 12, 42, 12, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F8FAFC';
    roundRect(ctx, cupX + 24, cupY - 22, 34, 11, 4); ctx.fill(); ctx.stroke();

    // Full-Length Dressing Mirror beside Cupboard!
    const mirX = cupX + cupW + 14;
    const mirY = floorY - 178;
    ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 4;
    roundRect(ctx, mirX, mirY, 50, 166, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.beginPath();
    ctx.moveTo(mirX + 8, mirY + 8); ctx.lineTo(mirX + 22, mirY + 8);
    ctx.lineTo(mirX + 12, mirY + 150); ctx.lineTo(mirX + 4, mirY + 150);
    ctx.closePath(); ctx.fill();

    // Wall Calendar next to Wall Clock!
    const calX = wcX + 54;
    const calY = wcY - 26;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
    roundRect(ctx, calX, calY, 46, 54, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#DC2626';
    roundRect(ctx, calX, calY, 46, 16, 4); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 8px sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('DEC', calX + 23, calY + 8);
    ctx.fillStyle = '#0F172A'; ctx.font = '900 18px "Fredoka", sans-serif';
    ctx.fillText('22', calX + 23, calY + 34);

    // Pair of Shoes neatly placed near Cupboard!
    ctx.fillStyle = '#1E293B'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 1.6;
    roundRect(ctx, cupX + 22, floorY + 22, 24, 11, 5); ctx.fill(); ctx.stroke();
    roundRect(ctx, cupX + 52, floorY + 24, 24, 11, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cupX + 24, floorY + 29, 20, 3);
    ctx.fillRect(cupX + 54, floorY + 31, 20, 3);

    // ---- STUDY TABLE + LAMP + BOOKS + COLLEGE BAG (right side) ----
    const deskW = Math.min(185, w * 0.19);
    const deskX = w - deskW - Math.max(24, w * 0.05);
    const deskY = floorY - 82;
    // Legs
    ctx.fillStyle = '#78350F';
    ctx.fillRect(deskX + 10, deskY + 12, 12, 84);
    ctx.fillRect(deskX + deskW - 22, deskY + 12, 12, 84);
    // Tabletop
    ctx.fillStyle = '#92400E'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2.6;
    roundRect(ctx, deskX, deskY, deskW, 18, 4); ctx.fill(); ctx.stroke();
    // Stack of books
    ctx.fillStyle = '#EF4444'; roundRect(ctx, deskX + 18, deskY - 14, 44, 14, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3B82F6'; roundRect(ctx, deskX + 22, deskY - 26, 38, 12, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#10B981'; roundRect(ctx, deskX + 25, deskY - 36, 32, 10, 3); ctx.fill(); ctx.stroke();
    // Desk lamp
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(deskX + deskW - 36, deskY); ctx.lineTo(deskX + deskW - 36, deskY - 46); ctx.lineTo(deskX + deskW - 56, deskY - 58); ctx.stroke();
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath(); ctx.arc(deskX + deskW - 56, deskY - 54, 14, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Chair with folded college uniform clothes draped over it!
    const chairX = deskX + 34;
    ctx.fillStyle = '#78350F'; ctx.strokeStyle = '#451A03';
    roundRect(ctx, chairX, floorY - 58, 52, 62, 6); ctx.fill(); ctx.stroke();
    if (!isDressed) {
      // Clothes waiting on chair!
      ctx.fillStyle = '#2563EB';
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 2.2;
      roundRect(ctx, chairX + 4, floorY - 62, 44, 32, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(chairX + 6, floorY - 46, 40, 5);
    }
    // College Bag resting beside study table
    const bagX = deskX - 46;
    const bagY = floorY - 48;
    ctx.fillStyle = '#DC2626'; ctx.strokeStyle = '#7F1D1D'; ctx.lineWidth = 2.6;
    roundRect(ctx, bagX, bagY, 44, 52, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#991B1B';
    roundRect(ctx, bagX + 7, bagY + 26, 30, 19, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(bagX + 16, bagY + 22, 12, 5);

    // ---- COZY WOODEN BED (left-center) ----
    const bedW = Math.min(285, w * 0.28);
    const bedX = Math.max(cupX + cupW + 24, w * 0.22);
    const bedY = floorY - 36;
    // Headboard
    ctx.fillStyle = '#78350F'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 3;
    roundRect(ctx, bedX - 8, bedY - 76, 26, 120, 8); ctx.fill(); ctx.stroke();
    // Footboard
    roundRect(ctx, bedX + bedW - 14, bedY - 24, 22, 68, 6); ctx.fill(); ctx.stroke();
    // Mattress
    ctx.fillStyle = '#FFFFFF';
    roundRect(ctx, bedX + 12, bedY - 12, bedW - 22, 40, 10); ctx.fill(); ctx.stroke();
    // Fluffy white pillow
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2.5;
    roundRect(ctx, bedX + 20, bedY - 30, 68, 28, 12); ctx.fill(); ctx.stroke();

    // Character inside bed during Scene 1 (sleeping -> sitting up)
    if (wakeProgress < 0.75) {
      window.CharactersArt.drawSleepingStudent(ctx, bedX + 108, bedY - 12, 1.15, t, { wakeProgress });
    }

    // Cozy Blue Quilted Blanket
    const blanketPull = wakeProgress > 0.05 ? Math.min(1, wakeProgress * 1.4) * 44 : 0;
    const blkGrad = ctx.createLinearGradient(bedX + 60, bedY - 20, bedX + bedW, bedY + 34);
    blkGrad.addColorStop(0, '#38BDF8');
    blkGrad.addColorStop(1, '#0284C7');
    ctx.fillStyle = blkGrad;
    ctx.strokeStyle = '#075985';
    ctx.lineWidth = 2.6;
    roundRect(ctx, bedX + 76 + blanketPull, bedY - 18, bedW - 88 - blanketPull, 46, 12);
    ctx.fill(); ctx.stroke();
    // Blanket fold stripe
    ctx.fillStyle = '#E0F2FE';
    roundRect(ctx, bedX + 76 + blanketPull, bedY - 18, 20, 44, 6); ctx.fill(); ctx.stroke();
    // Bed frame bottom rail
    ctx.fillStyle = '#92400E'; ctx.strokeStyle = '#451A03';
    roundRect(ctx, bedX + 6, bedY + 22, bedW - 6, 20, 4); ctx.fill(); ctx.stroke();

    // ---- NIGHTSTAND + VIBRATING TWIN-BELL ALARM CLOCK ----
    const nsX = bedX + bedW + 16;
    const nsY = floorY - 38;
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2.4;
    roundRect(ctx, nsX, nsY, 64, 52, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#D97706';
    roundRect(ctx, nsX + 6, nsY + 10, 52, 18, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath(); ctx.arc(nsX + 32, nsY + 19, 3.5, 0, Math.PI * 2); ctx.fill();

    // Alarm clock position (saved for click hit-testing!)
    const alarmX = nsX + 32;
    const alarmY = nsY - 22;
    const shakeX = alarmRinging ? Math.sin(t * 58) * 3.5 : 0;
    const shakeRot = alarmRinging ? Math.sin(t * 64) * 0.14 : 0;
    ctx.save();
    ctx.translate(alarmX + shakeX, alarmY);
    ctx.rotate(shakeRot);

    // Ringing visual shockwaves!
    if (alarmRinging) {
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3;
      const wave = (t * 3.5) % 1;
      for (let wv = 0; wv < 2; wv++) {
        const p = (wave + wv * 0.5) % 1;
        ctx.globalAlpha = 1 - p;
        ctx.beginPath(); ctx.arc(-26, -18, 10 + p * 22, Math.PI * 0.8, Math.PI * 1.45); ctx.stroke();
        ctx.beginPath(); ctx.arc(26, -18, 10 + p * 22, -Math.PI * 0.45, Math.PI * 0.2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    // Twin bells
    ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(-15, -18, 9, Math.PI * 0.8, Math.PI * 2.1); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(15, -18, 9, Math.PI * 0.9, Math.PI * 2.2); ctx.fill(); ctx.stroke();
    // Red body
    ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#7F1D1D'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Clock face
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(0, 0, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Hands at 8:00
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-7, 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -11); ctx.stroke();
    ctx.restore();

    // Small glowing ring highlight around clock if clickable
    if (showBedClickHint && alarmRinging) {
      ctx.save();
      ctx.strokeStyle = `rgba(239,68,68,${0.4 + Math.sin(t * 7) * 0.35})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(alarmX, alarmY, 34 + Math.sin(t * 7) * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // ---- STANDING CHARACTER (end of Scene 1 wake-up & all of Scene 2!) ----
    if (wakeProgress >= 0.75) {
      const charX = w * 0.56;
      const charY = state.taskPanelOffset ? floorY - 30 : floorY + 56;
      const charScale = state.taskPanelOffset ? Math.min(1.22, h / 580) : Math.min(1.42, h / 500);
      window.CharactersArt.drawFrontStudent(ctx, charX, charY, charScale, t, {
        isDressed,
        action: taskAction,
        actionProgress: taskProgress,
        holdingBag: isDressed
      });

      // Bathroom shower curtain transition overlay when taking a bath!
      if (taskAction === 'bath') {
        const slide = Math.sin(Math.min(1, taskProgress) * Math.PI);
        const curW = 140 * slide;
        ctx.save();
        ctx.fillStyle = 'rgba(204,251,241,0.92)';
        ctx.strokeStyle = '#0D9488';
        ctx.lineWidth = 3;
        roundRect(ctx, charX - curW / 2, charY - 220, curW, 224, 16);
        ctx.fill(); ctx.stroke();
        // Steam clouds
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.arc(charX - 40 + i * 16, charY - 220 + Math.sin(t * 6 + i) * 8, 16, 0, Math.PI * 2);
          ctx.fill();
        }
        // Water droplets popping out
        ctx.fillStyle = '#38BDF8';
        for (let d = 0; d < 8; d++) {
          const dy = charY - 180 + ((t * 140 + d * 36) % 160);
          ctx.beginPath(); ctx.arc(charX - 46 + (d % 4) * 30, dy, 4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    }

    return {
      alarmHitbox: { x: alarmX, y: alarmY, r: 44 },
      bedHitbox: { x: bedX, y: bedY - 40, w: bedW, h: 90 }
    };
  }

  // =========================================================================
  // 3. SCENE 4 — TOP-DOWN ILLUSTRATED CITY ROUTE MAP
  // =========================================================================
  function drawRouteMap(ctx, w, h, t, selectedRouteId) {
    // Lush park green city base
    ctx.fillStyle = '#BBF7D0';
    ctx.fillRect(0, 0, w, h);

    // Subtle map grid texture
    ctx.strokeStyle = 'rgba(22,163,74,0.12)';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (let gy = 0; gy < h; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

    // Decorative blue river curving through corner
    ctx.strokeStyle = '#7DD3FC';
    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.65, -20);
    ctx.bezierCurveTo(w * 0.72, h * 0.3, w * 0.55, h * 0.68, w * 0.64, h + 20);
    ctx.stroke();

    // City blocks & rooftop cartoon buildings
    const blocks = [
      [0.24, 0.36, 0.08, 0.12, '#FED7AA'], [0.36, 0.42, 0.09, 0.11, '#FBCFE8'],
      [0.50, 0.38, 0.08, 0.13, '#BAE6FD'], [0.22, 0.64, 0.09, 0.12, '#FEF08A'],
      [0.44, 0.66, 0.09, 0.11, '#DDD6FE'], [0.68, 0.56, 0.08, 0.12, '#FECACA']
    ];
    blocks.forEach(([bx, by, bw, bh, col]) => {
      const rx = bx * w, ry = by * h, rw = bw * w, rh = bh * h;
      ctx.fillStyle = 'rgba(15,23,42,0.12)';
      roundRect(ctx, rx + 5, ry + 5, rw, rh, 8); ctx.fill();
      ctx.fillStyle = col; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2;
      roundRect(ctx, rx, ry, rw, rh, 8); ctx.fill(); ctx.stroke();
    });

    // Green parks & trees
    [[0.18, 0.25], [0.58, 0.22], [0.76, 0.32], [0.34, 0.78], [0.78, 0.76], [0.16, 0.80]].forEach(([px, py], i) => {
      ctx.fillStyle = '#22C55E';
      ctx.beginPath(); ctx.arc(px * w, py * h, 14 + (i % 2) * 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4ADE80';
      ctx.beginPath(); ctx.arc(px * w - 4, py * h - 4, 8, 0, Math.PI * 2); ctx.fill();
    });

    const startPt = { x: w * 0.11, y: h * 0.44 };
    const endPt = { x: w * 0.89, y: h * 0.40 };

    const routePaths = {
      main: [startPt, { x: w * 0.36, y: h * 0.42 }, { x: w * 0.64, y: h * 0.41 }, endPt],
      back: [startPt, { x: w * 0.24, y: h * 0.14 }, { x: w * 0.72, y: h * 0.12 }, endPt],
      market: [startPt, { x: w * 0.28, y: h * 0.68 }, { x: w * 0.72, y: h * 0.67 }, endPt]
    };

    const routeColors = {
      main: '#EF4444',
      back: '#10B981',
      market: '#F59E0B'
    };

    // Draw all 3 asphalt roads
    Object.entries(routePaths).forEach(([id, pts]) => {
      const selected = selectedRouteId === id;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Selection glow
      if (selected) {
        ctx.strokeStyle = routeColors[id];
        ctx.globalAlpha = 0.35 + Math.sin(t * 6) * 0.12;
        ctx.lineWidth = 42;
        traceBezier(ctx, pts);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Road border
      ctx.strokeStyle = selected ? routeColors[id] : '#475569';
      ctx.lineWidth = selected ? 28 : 22;
      traceBezier(ctx, pts);
      ctx.stroke();

      // Road surface
      ctx.strokeStyle = selected ? '#1E293B' : '#64748B';
      ctx.lineWidth = selected ? 21 : 16;
      traceBezier(ctx, pts);
      ctx.stroke();

      // Animated dashed flow line
      ctx.strokeStyle = selected ? '#FEF08A' : 'rgba(255,255,255,0.65)';
      ctx.lineWidth = selected ? 4 : 2.5;
      ctx.setLineDash([12, 12]);
      ctx.lineDashOffset = -t * 36;
      traceBezier(ctx, pts);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving mini vehicle dots indicating traffic level
      const trafficCount = id === 'main' ? 5 : id === 'market' ? 3 : 1;
      for (let m = 0; m < trafficCount; m++) {
        const u = ((t * (id === 'main' ? 0.14 : 0.09) + m / trafficCount) % 1);
        const mp = sampleCubicBezier(pts, u);
        ctx.fillStyle = routeColors[id];
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(mp.x, mp.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    });

    // HOME Marker
    drawMapPin(ctx, startPt.x, startPt.y, '🏠', 'HOME', '#2563EB');
    // SCHOOL Marker
    drawMapPin(ctx, endPt.x, endPt.y, '🏫', 'SCHOOL', '#DC2626');

    return routePaths;
  }

  function traceBezier(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.bezierCurveTo(pts[1].x, pts[1].y, pts[2].x, pts[2].y, pts[3].x, pts[3].y);
  }

  function sampleCubicBezier(pts, t) {
    const mt = 1 - t;
    return {
      x: mt * mt * mt * pts[0].x + 3 * mt * mt * t * pts[1].x + 3 * mt * t * t * pts[2].x + t * t * t * pts[3].x,
      y: mt * mt * mt * pts[0].y + 3 * mt * mt * t * pts[1].y + 3 * mt * t * t * pts[2].y + t * t * t * pts[3].y
    };
  }

  function drawMapPin(ctx, x, y, emoji, label, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.beginPath(); ctx.ellipse(0, 6, 18, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, -14, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '18px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(emoji, 0, -13);
    ctx.fillStyle = '#0F172A';
    roundRect(ctx, -34, 10, 68, 20, 6); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 10px "Nunito", sans-serif';
    ctx.fillText(label, 0, 20);
    ctx.restore();
  }

  // =========================================================================
  // 4. SCENE 5 — SUBWAY SURFERS 2.5D PERSPECTIVE INDIAN CITY ROAD
  // =========================================================================
  function getRoadMetrics(w, h) {
    const horizonY = h * 0.34;
    const vanishX = w * 0.5;
    const roadBottomHalfW = Math.min(w * 0.44, 460);
    const roadTopHalfW = Math.min(w * 0.068, 62);
    return { horizonY, vanishX, roadBottomHalfW, roadTopHalfW };
  }

  // Project normalized (lane: -1,0,1, z: 0=far horizon .. 1=player bottom) into screen coords
  function projectRoad(w, h, laneOffset, z) {
    const { horizonY, vanishX, roadBottomHalfW, roadTopHalfW } = getRoadMetrics(w, h);
    // Non-linear perspective curve makes far objects approach slowly and speed up near player!
    const p = Math.pow(Math.max(0, z), 2.15);
    const y = horizonY + (h - horizonY) * p;
    const halfW = roadTopHalfW + (roadBottomHalfW - roadTopHalfW) * p;
    const laneStep = halfW * 0.64; // centers of lanes -1, 0, 1
    const x = vanishX + laneOffset * laneStep;
    const scale = 0.14 + p * 1.05;
    return { x, y, scale, halfW, p };
  }

  function drawRunnerWorld(ctx, w, h, t, world = {}) {
    const { scrollDist = 0, routeId = 'main', progress = 0, lateMood = false } = world;
    const { horizonY, vanishX, roadBottomHalfW, roadTopHalfW } = getRoadMetrics(w, h);

    // 1. Vibrant morning sky + sun + clouds + birds
    drawSky(ctx, w, h, t, lateMood ? 'late' : 'morning', 0.35);

    // 2. Distant city skyline & College Landmark growing larger as progress approaches 100%!
    ctx.fillStyle = routeId === 'back' ? '#86EFAC' : '#93C5FD';
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    for (let x = 0; x <= w; x += 48) {
      const bump = 16 + Math.abs(Math.sin(x * 0.02)) * 28;
      ctx.lineTo(x, horizonY - bump);
    }
    ctx.lineTo(w, horizonY);
    ctx.closePath();
    ctx.fill();

    // Growing College Clock Tower right at vanishing point!
    const towerScale = 0.45 + progress * 1.15;
    ctx.save();
    ctx.translate(vanishX, horizonY + 2);
    ctx.scale(towerScale, towerScale);
    ctx.fillStyle = '#E11D48';
    ctx.strokeStyle = '#881337';
    ctx.lineWidth = 2;
    ctx.fillRect(-34, -68, 68, 68);
    ctx.strokeRect(-34, -68, 68, 68);
    ctx.fillStyle = '#FEF3C7';
    ctx.fillRect(-26, -62, 52, 58);
    // Dome roof
    ctx.fillStyle = '#B91C1C';
    ctx.beginPath();
    ctx.moveTo(-40, -68);
    ctx.lineTo(0, -104);
    ctx.lineTo(40, -68);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Flag fluttering
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -104); ctx.lineTo(0, -124); ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath(); ctx.moveTo(0, -124); ctx.lineTo(18, -118 + Math.sin(t * 9) * 2); ctx.lineTo(0, -112); ctx.closePath(); ctx.fill();
    // Clock dial
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1E293B';
    ctx.beginPath(); ctx.arc(0, -42, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 3. Outer lush ground / grass shoulder
    const groundGrad = ctx.createLinearGradient(0, horizonY, 0, h);
    if (routeId === 'back') {
      groundGrad.addColorStop(0, '#4ADE80');
      groundGrad.addColorStop(1, '#15803D');
    } else if (routeId === 'market') {
      groundGrad.addColorStop(0, '#FDE68A');
      groundGrad.addColorStop(1, '#D97706');
    } else {
      groundGrad.addColorStop(0, '#94A3B8');
      groundGrad.addColorStop(1, '#475569');
    }
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, horizonY, w, h - horizonY);

    // 4. Elevated sidewalks / footpaths flanking both sides of the road
    const sideBottomW = roadBottomHalfW * 1.42;
    const sideTopW = roadTopHalfW * 1.42;
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(vanishX - sideTopW, horizonY);
    ctx.lineTo(vanishX + sideTopW, horizonY);
    ctx.lineTo(vanishX + sideBottomW, h);
    ctx.lineTo(vanishX - sideBottomW, h);
    ctx.closePath();
    ctx.fill();

    // 5. Perspective Asphalt Road
    const roadGrad = ctx.createLinearGradient(0, horizonY, 0, h);
    roadGrad.addColorStop(0, '#64748B');
    roadGrad.addColorStop(0.5, '#475569');
    roadGrad.addColorStop(1, '#334155');
    ctx.fillStyle = roadGrad;
    ctx.beginPath();
    ctx.moveTo(vanishX - roadTopHalfW, horizonY);
    ctx.lineTo(vanishX + roadTopHalfW, horizonY);
    ctx.lineTo(vanishX + roadBottomHalfW, h);
    ctx.lineTo(vanishX - roadBottomHalfW, h);
    ctx.closePath();
    ctx.fill();

    // 6. Scrolling painted black-and-yellow Indian curb stripes & lane dashes
    const stripeCount = 14;
    const phase = (scrollDist * 0.45) % 1;
    for (let i = 0; i < stripeCount; i++) {
      const z0 = (i + phase) / stripeCount;
      const z1 = (i + phase + 0.55) / stripeCount;
      if (z1 > 1.05) continue;
      const a = projectRoad(w, h, 0, Math.min(1.05, z0));
      const b = projectRoad(w, h, 0, Math.min(1.05, z1));

      // Black & Yellow Curb blocks
      const isYellow = (i + Math.floor(scrollDist * 0.45)) % 2 === 0;
      ctx.fillStyle = isYellow ? '#FACC15' : '#1E293B';
      // Left curb
      ctx.beginPath();
      ctx.moveTo(vanishX - a.halfW - 10 * a.scale, a.y);
      ctx.lineTo(vanishX - a.halfW, a.y);
      ctx.lineTo(vanishX - b.halfW, b.y);
      ctx.lineTo(vanishX - b.halfW - 10 * b.scale, b.y);
      ctx.closePath();
      ctx.fill();
      // Right curb
      ctx.beginPath();
      ctx.moveTo(vanishX + a.halfW, a.y);
      ctx.lineTo(vanishX + a.halfW + 10 * a.scale, a.y);
      ctx.lineTo(vanishX + b.halfW + 10 * b.scale, b.y);
      ctx.lineTo(vanishX + b.halfW, b.y);
      ctx.closePath();
      ctx.fill();

      // White dashed lane dividers (between lane -1/0 and 0/1)
      ctx.strokeStyle = 'rgba(255,255,255,0.88)';
      ctx.lineWidth = Math.max(1.4, 5.5 * b.scale);
      [-0.33, 0.33].forEach((div) => {
        ctx.beginPath();
        ctx.moveTo(vanishX + div * a.halfW * 2 * 0.5, a.y);
        ctx.lineTo(vanishX + div * b.halfW * 2 * 0.5, b.y);
        ctx.stroke();
      });
    }

    // 7. Scrolling Roadside Indian Houses, Shops, Trees & Streetlights (Painter's Order: far -> near!)
    const propSlots = 9;
    const propPhase = (scrollDist * 0.16) % 1;
    const shopSigns = ['TEA SHOP', 'GROCERY', 'RESTAURANT', 'BAKERY', 'MEDICAL', 'BUS STOP', 'CAFE', 'BOOKS'];
    const houseColors = ['#FDE68A', '#FBCFE8', '#BAE6FD', '#BBF7D0', '#FED7AA', '#DDD6FE'];

    for (let i = 0; i < propSlots; i++) {
      const z = (i + propPhase) / propSlots;
      if (z < 0.04 || z > 1.12) continue;
      const proj = projectRoad(w, h, 0, Math.min(1.08, z));
      const idx = i - Math.floor(scrollDist * 0.16);
      const colorL = houseColors[Math.abs(idx * 3 + 1) % houseColors.length];
      const colorR = houseColors[Math.abs(idx * 5 + 2) % houseColors.length];
      const signL = shopSigns[Math.abs(idx) % shopSigns.length];
      const signR = shopSigns[Math.abs(idx + 3) % shopSigns.length];

      const offsetDist = proj.halfW * 1.16;

      // Left building or tree
      if (routeId === 'back' && Math.abs(idx) % 2 === 0) {
        drawCartoonTree(ctx, vanishX - offsetDist - 24 * proj.scale, proj.y, proj.scale * 1.25, Math.sin(t * 2 + i) * 3);
      } else {
        drawSideBuilding(ctx, vanishX - offsetDist, proj.y, proj.scale, -1, colorL, signL, routeId);
      }

      // Right building or tree
      if (routeId === 'back' && Math.abs(idx + 1) % 2 === 0) {
        drawPalmTree(ctx, vanishX + offsetDist + 24 * proj.scale, proj.y, proj.scale * 1.22, Math.sin(t * 2 + i) * 3);
      } else {
        drawSideBuilding(ctx, vanishX + offsetDist, proj.y, proj.scale, 1, colorR, signR, routeId);
      }

      // Streetlight pole + Roadside Indian Sign / Plant on alternating slots
      if (Math.abs(idx) % 2 === 0) {
        [-1, 1].forEach((side) => {
          const lx = vanishX + side * (proj.halfW * 1.07);
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = Math.max(1.2, 4.5 * proj.scale);
          ctx.beginPath();
          ctx.moveTo(lx, proj.y);
          ctx.lineTo(lx, proj.y - 96 * proj.scale);
          ctx.lineTo(lx - side * 18 * proj.scale, proj.y - 96 * proj.scale);
          ctx.stroke();
          ctx.fillStyle = '#FEF08A';
          ctx.beginPath();
          ctx.arc(lx - side * 18 * proj.scale, proj.y - 92 * proj.scale, Math.max(1.8, 5 * proj.scale), 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (z > 0.16) {
        // Colorful street vendor cart umbrella on left sidewalk
        const vx = vanishX - proj.halfW * 1.12;
        ctx.fillStyle = '#EA580C';
        ctx.beginPath(); ctx.arc(vx, proj.y - 34 * proj.scale, 16 * proj.scale, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(vx - 12 * proj.scale, proj.y - 16 * proj.scale, 24 * proj.scale, 16 * proj.scale);
        // Yellow Indian road sign triangle on right sidewalk
        const sx = vanishX + proj.halfW * 1.12;
        ctx.strokeStyle = '#334155'; ctx.lineWidth = Math.max(1, 2.6 * proj.scale);
        ctx.beginPath(); ctx.moveTo(sx, proj.y); ctx.lineTo(sx, proj.y - 38 * proj.scale); ctx.stroke();
        ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#DC2626'; ctx.lineWidth = Math.max(1, 2 * proj.scale);
        ctx.beginPath();
        ctx.moveTo(sx, proj.y - 54 * proj.scale);
        ctx.lineTo(sx - 11 * proj.scale, proj.y - 34 * proj.scale);
        ctx.lineTo(sx + 11 * proj.scale, proj.y - 34 * proj.scale);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }

      // Zebra junction crossing stripes every 5th slot
      if (Math.abs(idx) % 5 === 0 && z > 0.14 && z < 0.96) {
        ctx.fillStyle = 'rgba(255,255,255,0.52)';
        for (let zc = -3; zc <= 3; zc++) {
          const zw = (proj.halfW * 0.16);
          ctx.fillRect(vanishX + zc * proj.halfW * 0.25 - zw / 2, proj.y - 3 * proj.scale, zw, Math.max(2, 6 * proj.scale));
        }
      }

      // Festive Market Road bunting flags strung across road!
      if (routeId === 'market' && Math.abs(idx) % 3 === 1 && z > 0.12) {
        const leftX = vanishX - proj.halfW * 1.07;
        const rightX = vanishX + proj.halfW * 1.07;
        const topY = proj.y - 98 * proj.scale;
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = Math.max(1, 2 * proj.scale);
        ctx.beginPath();
        ctx.moveTo(leftX, topY);
        ctx.quadraticCurveTo(vanishX, topY + 20 * proj.scale, rightX, topY);
        ctx.stroke();
        const fColors = ['#EF4444', '#FACC15', '#22C55E', '#EC4899', '#3B82F6'];
        for (let f = 1; f < 8; f++) {
          const u = f / 8;
          const fx = leftX + (rightX - leftX) * u;
          const fy = topY + Math.sin(u * Math.PI) * 14 * proj.scale;
          ctx.fillStyle = fColors[f % fColors.length];
          ctx.beginPath();
          ctx.moveTo(fx - 5 * proj.scale, fy);
          ctx.lineTo(fx + 5 * proj.scale, fy);
          ctx.lineTo(fx, fy + 13 * proj.scale);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
  }

  function drawSideBuilding(ctx, x, y, scale, side, wallColor, signText, routeId) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const bw = 115;
    const bh = routeId === 'main' ? 156 : 122;
    const bx = side < 0 ? -bw - 8 : 8;

    // House main body
    ctx.fillStyle = wallColor;
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.4;
    ctx.fillRect(bx, -bh, bw, bh);
    ctx.strokeRect(bx, -bh, bw, bh);

    // Parapet roof
    ctx.fillStyle = routeId === 'market' ? '#EA580C' : '#0F766E';
    ctx.fillRect(bx - 4, -bh - 10, bw + 8, 12);

    // Colorful shop awning on ground floor
    const awningColor = side < 0 ? '#DC2626' : '#2563EB';
    ctx.fillStyle = awningColor;
    ctx.fillRect(bx + 6, -54, bw - 12, 16);
    ctx.fillStyle = '#FFFFFF';
    for (let sx = bx + 14; sx < bx + bw - 14; sx += 20) {
      ctx.fillRect(sx, -54, 10, 16);
    }

    // Shop signboard
    if (routeId !== 'back' && scale > 0.25) {
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 1.6;
      ctx.fillRect(bx + 12, -72, bw - 24, 16);
      ctx.strokeRect(bx + 12, -72, bw - 24, 16);
      ctx.fillStyle = '#78350F';
      ctx.font = '800 9px "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(signText, bx + bw / 2, -64);
    }

    // Upper floor windows
    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1.8;
    for (let wx = bx + 16; wx < bx + bw - 26; wx += 36) {
      ctx.fillRect(wx, -bh + 22, 22, 26);
      ctx.strokeRect(wx, -bh + 22, 22, 26);
      // Balcony grill
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(wx - 2, -bh + 44, 26, 4);
      ctx.fillStyle = '#38BDF8';
    }

    // Ground floor shop door
    ctx.fillStyle = '#475569';
    ctx.fillRect(bx + 24, -36, bw - 48, 36);

    ctx.restore();
  }

  // =========================================================================
  // 5. SCENE 6 — COLLEGE ARRIVAL GATE, GUARD, STUDENTS & CLASSROOM
  // =========================================================================
  function drawCollegeArrival(ctx, w, h, t, outcome = 'perfect', isDressed = true) {
    const mood = outcome === 'missed' ? 'missed' : outcome === 'late' ? 'late' : 'morning';
    drawSky(ctx, w, h, t, mood, 0.56);

    const groundY = h * 0.58;

    // College Main Multi-Story Building behind gate
    const bW = Math.min(540, w * 0.62);
    const bH = Math.min(200, h * 0.31);
    const bX = w / 2 - bW / 2;
    const bY = groundY - bH + 14;
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 3;
    roundRect(ctx, bX, bY, bW, bH, 6); ctx.fill(); ctx.stroke();
    // Red terracotta roof accent
    ctx.fillStyle = '#B91C1C';
    ctx.fillRect(bX - 10, bY - 14, bW + 20, 18);
    // Central clock pediment
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 74, bY - 14);
    ctx.lineTo(w / 2, bY - 62);
    ctx.lineTo(w / 2 + 74, bY - 14);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(w / 2, bY - 30, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Fluttering Indian college flag
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(w / 2, bY - 62); ctx.lineTo(w / 2, bY - 104); ctx.stroke();
    ctx.fillStyle = '#F97316';
    ctx.fillRect(w / 2, bY - 104, 34, 8);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(w / 2, bY - 96, 34, 8);
    ctx.fillStyle = '#16A34A';
    ctx.fillRect(w / 2, bY - 88, 34, 8);

    // Arched Classroom Windows
    for (let r = 0; r < 2; r++) {
      for (let wx = bX + 34; wx < bX + bW - 50; wx += 58) {
        ctx.fillStyle = outcome === 'perfect' ? '#38BDF8' : '#7DD3FC';
        ctx.strokeStyle = '#78350F';
        ctx.lineWidth = 2;
        roundRect(ctx, wx, bY + 28 + r * 66, 34, 42, 12);
        ctx.fill(); ctx.stroke();
      }
    }

    // Lush Campus Lawn & Courtyard
    ctx.fillStyle = outcome === 'missed' ? '#86EFAC' : '#4ADE80';
    ctx.fillRect(0, groundY, w, h - groundY);
    // Paved Walkway
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 120, groundY);
    ctx.lineTo(w / 2 + 120, groundY);
    ctx.lineTo(w / 2 + 230, h);
    ctx.lineTo(w / 2 - 230, h);
    ctx.closePath();
    ctx.fill();

    // Campus Trees framing entrance
    drawCartoonTree(ctx, w * 0.12, groundY + 34, 1.05, Math.sin(t * 1.5) * 3);
    drawCartoonTree(ctx, w * 0.88, groundY + 34, 1.05, Math.sin(t * 1.5 + 1) * 3);

    // Compound Wall & Grand Entrance Pillars
    ctx.fillStyle = '#FED7AA'; ctx.strokeStyle = '#9A3412'; ctx.lineWidth = 3;
    ctx.fillRect(0, groundY - 40, w / 2 - 140, 62); ctx.strokeRect(0, groundY - 40, w / 2 - 140, 62);
    ctx.fillRect(w / 2 + 140, groundY - 40, w / 2, 62); ctx.strokeRect(w / 2 + 140, groundY - 40, w / 2, 62);

    // Gate Pillars
    ctx.fillStyle = '#DC2626'; ctx.strokeStyle = '#7F1D1D';
    roundRect(ctx, w / 2 - 154, groundY - 124, 34, 152, 4); ctx.fill(); ctx.stroke();
    roundRect(ctx, w / 2 + 120, groundY - 124, 34, 152, 4); ctx.fill(); ctx.stroke();

    // Grand Entrance Arch Signboard
    ctx.fillStyle = '#1E3A8A'; ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 4;
    roundRect(ctx, w / 2 - 166, groundY - 158, 332, 42, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.font = '800 18px "Fredoka", "Nunito", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCHOOL', w / 2, groundY - 137);

    // Wrought Iron Gate (open for Perfect/JustInTime, half-closed for Late, shut for Missed!)
    const gateClosed = outcome === 'missed' ? 1 : outcome === 'late' ? 0.6 : 0.12;
    const leafW = 112 * gateClosed;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 4;
    [-1, 1].forEach((side) => {
      const startX = w / 2 + side * 120;
      const endX = startX - side * leafW;
      ctx.beginPath();
      ctx.moveTo(startX, groundY - 98);
      ctx.lineTo(endX, groundY - 98);
      ctx.lineTo(endX, groundY + 24);
      ctx.lineTo(startX, groundY + 24);
      ctx.stroke();
      for (let bx = 0; bx <= leafW; bx += 18) {
        const xPos = startX - side * bx;
        ctx.beginPath(); ctx.moveTo(xPos, groundY - 98); ctx.lineTo(xPos, groundY + 24); ctx.stroke();
      }
    });

    // Security Guard Booth (left of gate)
    ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#0369A1'; ctx.lineWidth = 3;
    roundRect(ctx, w / 2 - 246, groundY - 70, 74, 96, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0284C7';
    ctx.fillRect(w / 2 - 252, groundY - 82, 86, 16);

    // Animated Security Guard
    window.CharactersArt.drawSecurityGuard(
      ctx,
      w / 2 - 144,
      groundY + 72,
      1.0,
      t,
      outcome === 'perfect' || outcome === 'just_in_time' ? 'happy' : 'strict'
    );

    // Other students entering campus
    const stuOffsets = [
      { x: w / 2 - 70, shirt: '#EC4899', seed: 0 },
      { x: w / 2 + 86, shirt: '#10B981', seed: 1.8 },
      { x: w / 2 + 168, shirt: '#8B5CF6', seed: 3.1 }
    ];
    stuOffsets.forEach((s) => {
      window.CharactersArt.drawPedestrian(ctx, s.x, groundY + 40 + (outcome === 'perfect' ? -Math.abs(Math.sin(t * 6 + s.seed)) * 8 : 0), 0.92, t, {
        shirt: s.shirt,
        walking: outcome !== 'missed',
        seed: s.seed
      });
    });

    // Main Player Character Front-and-Center reacting to outcome!
    const playerAction = outcome === 'perfect' ? 'cheer' : outcome === 'just_in_time' ? 'cheer' : outcome === 'late' ? 'panic' : 'sad';
    window.CharactersArt.drawFrontStudent(ctx, w / 2, groundY + 148, 1.38, t, {
      isDressed,
      action: playerAction,
      holdingBag: true
    });

    // Celebratory Confetti Rain for Perfect / Just In Time!
    if (outcome === 'perfect' || outcome === 'just_in_time') {
      const colors = ['#FACC15', '#EF4444', '#22C55E', '#3B82F6', '#EC4899', '#A855F7'];
      for (let i = 0; i < (outcome === 'perfect' ? 42 : 20); i++) {
        const cx = (i * 73 + t * (28 + (i % 5) * 8)) % w;
        const cy = (i * 41 + t * (90 + (i % 4) * 26)) % (h * 0.92);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * 4 + i);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(-5, -3, 10, 6);
        ctx.restore();
      }
    }
  }

  return {
    drawStartMorning,
    drawBedroom,
    drawRouteMap,
    drawRunnerWorld,
    drawCollegeArrival,
    projectRoad
  };
})();
