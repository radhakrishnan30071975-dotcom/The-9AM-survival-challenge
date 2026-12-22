// Separate House Rooms, Boarding Animations, Driver-Controlled Rides & School Classroom
// Additive module for "The 9 AM Survival Challenge"

window.HouseSchoolArt = (() => {
  const { roundRect } = window.ObjectsArt;

  function drawDoorway(ctx, x, y, w, h, label) {
    ctx.fillStyle = '#78350F';
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 3;
    roundRect(ctx, x, y, w, h, 6);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#1E293B';
    roundRect(ctx, x + 8, y + 8, w - 16, h - 8, 4);
    ctx.fill();

    // Warm hallway glow
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, 'rgba(254,243,199,0.28)');
    g.addColorStop(1, 'rgba(254,243,199,0.06)');
    ctx.fillStyle = g;
    ctx.fillRect(x + 8, y + 8, w - 16, h - 8);

    if (label) {
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2;
      roundRect(ctx, x + w / 2 - 46, y - 28, 92, 22, 6);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#78350F';
      ctx.font = '800 10px "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + w / 2, y - 17);
    }
  }

  function drawWallClock(ctx, x, y, r, clockText) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = Math.max(3, r * 0.14);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76);
      ctx.lineTo(Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88);
      ctx.stroke();
    }
    const mMatch = String(clockText || '8:00 AM').match(/(\d+):(\d+)/);
    const hrs = mMatch ? parseInt(mMatch[1], 10) : 8;
    const mins = mMatch ? parseInt(mMatch[2], 10) : 0;
    const minAng = (mins / 60) * Math.PI * 2 - Math.PI / 2;
    const hrAng = (((hrs % 12) + mins / 60) / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(hrAng) * r * 0.48, Math.sin(hrAng) * r * 0.48); ctx.stroke();
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(minAng) * r * 0.72, Math.sin(minAng) * r * 0.72); ctx.stroke();
    ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawTiledWall(ctx, w, floorY, c1, c2, lineCol) {
    const grad = ctx.createLinearGradient(0, 0, 0, floorY);
    grad.addColorStop(0, c1);
    grad.addColorStop(1, c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, floorY);
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 1.4;
    for (let x = 0; x < w; x += 56) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, floorY); ctx.stroke();
    }
    for (let y = 0; y < floorY; y += 46) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
  }

  // =========================================================================
  // SEPARATE RESTROOM — WASHBASIN, MIRROR, TOOTHBRUSH, TOOTHPASTE
  // =========================================================================
  function drawRestroom(ctx, w, h, t, opts = {}) {
    const { charX = w * 0.48, walking = false, facing = 1, action = 'brush', isDressed = false, clockText = '8:05 AM' } = opts;
    const floorY = h * 0.72;

    drawTiledWall(ctx, w, floorY, '#E0F2FE', '#BAE6FD', 'rgba(14,165,233,0.2)');

    // Checkered clean bathroom floor
    const tileW = 54;
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, floorY, w, h - floorY);
    for (let gx = 0; gx < w; gx += tileW) {
      for (let gy = floorY; gy < h; gy += 36) {
        if ((Math.floor(gx / tileW) + Math.floor((gy - floorY) / 36)) % 2 === 0) {
          ctx.fillStyle = '#CBD5E1';
          ctx.fillRect(gx, gy, tileW, 36);
        }
      }
    }

    // Room sign badge
    ctx.fillStyle = '#0369A1';
    roundRect(ctx, w * 0.5 - 88, 68, 176, 30, 999); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 13px "Fredoka", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🪥 RESTROOM', w * 0.5, 83);

    // Doorway back to Bedroom (left)
    drawDoorway(ctx, 26, floorY - 210, 88, 210, 'BEDROOM');
    drawWallClock(ctx, w * 0.84, h * 0.2, 28, clockText);

    // Large Mirror above Washbasin
    const bx = w * 0.58;
    const mirrorY = floorY - 245;
    ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 6;
    roundRect(ctx, bx - 78, mirrorY, 156, 126, 18); ctx.fill(); ctx.stroke();
    const mGrad = ctx.createLinearGradient(bx - 70, mirrorY, bx + 70, mirrorY + 120);
    mGrad.addColorStop(0, '#F0F9FF');
    mGrad.addColorStop(0.5, '#BAE6FD');
    mGrad.addColorStop(1, '#7DD3FC');
    ctx.fillStyle = mGrad;
    roundRect(ctx, bx - 72, mirrorY + 6, 144, 114, 12); ctx.fill();
    // Mirror reflection glare
    ctx.fillStyle = 'rgba(255,255,255,0.52)';
    ctx.beginPath();
    ctx.moveTo(bx - 52, mirrorY + 10);
    ctx.lineTo(bx - 22, mirrorY + 10);
    ctx.lineTo(bx - 56, mirrorY + 114);
    ctx.lineTo(bx - 70, mirrorY + 114);
    ctx.closePath(); ctx.fill();

    // Wall shelf under mirror with Toothpaste, Cup & Soap Dispenser
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.5;
    roundRect(ctx, bx - 84, floorY - 110, 168, 12, 4); ctx.fill(); ctx.stroke();
    // Toothpaste tube
    ctx.fillStyle = '#EF4444'; roundRect(ctx, bx - 64, floorY - 134, 18, 24, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(bx - 62, floorY - 124, 14, 8);
    // Toothbrush cup
    ctx.fillStyle = '#22C55E'; roundRect(ctx, bx - 36, floorY - 130, 18, 20, 4); ctx.fill(); ctx.stroke();
    // Soap dispenser
    ctx.fillStyle = '#0EA5E9'; roundRect(ctx, bx + 42, floorY - 136, 22, 26, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#334155'; ctx.fillRect(bx + 49, floorY - 144, 8, 8);

    // Washbasin Pedestal & Ceramic Sink
    ctx.fillStyle = '#F1F5F9'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    roundRect(ctx, bx - 20, floorY - 76, 40, 80, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.ellipse(bx, floorY - 76, 68, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Chrome faucet & running water!
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx + 26, floorY - 82); ctx.lineTo(bx + 26, floorY - 102); ctx.lineTo(bx + 6, floorY - 102); ctx.stroke();
    if (action === 'brush') {
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 4;
      ctx.setLineDash([7, 5]); ctx.lineDashOffset = -t * 70;
      ctx.beginPath(); ctx.moveTo(bx + 6, floorY - 98); ctx.lineTo(bx + 6, floorY - 72); ctx.stroke();
      ctx.setLineDash([]);
    }

    // Hanging Towel Rack (right side)
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(w * 0.78, floorY - 122); ctx.lineTo(w * 0.89, floorY - 122); ctx.stroke();
    ctx.fillStyle = '#F43F5E'; ctx.strokeStyle = '#9F1239'; ctx.lineWidth = 2.4;
    roundRect(ctx, w * 0.79, floorY - 122, 54, 84, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFE4E6'; ctx.fillRect(w * 0.79 + 2, floorY - 56, 50, 8);
    // Decorative ceramic tile border band
    ctx.fillStyle = 'rgba(2,132,199,0.22)';
    ctx.fillRect(0, floorY - 12, w, 12);
    // Small potted indoor plant on floor corner
    ctx.fillStyle = '#C2410C'; ctx.strokeStyle = '#7C2D12'; ctx.lineWidth = 2;
    roundRect(ctx, w * 0.14, floorY - 30, 32, 30, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#16A34A';
    ctx.beginPath(); ctx.arc(w * 0.14 + 16, floorY - 40, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4ADE80';
    ctx.beginPath(); ctx.arc(w * 0.14 + 12, floorY - 46, 10, 0, Math.PI * 2); ctx.fill();

    // Character standing/walking at basin
    window.CharactersArt.drawSideStudent(ctx, charX, floorY - 6, Math.min(1.3, h / 530), t, {
      isDressed,
      facing,
      walking,
      action: walking ? 'idle' : action,
      holdingBag: false
    });

    // Sparkly fresh bubbles when brushing
    if (action === 'brush' && !walking) {
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) {
        const bp = (t * 1.4 + i * 0.18) % 1;
        const ox = charX + 26 + Math.sin(i * 2.1 + t * 4) * 18;
        const oy = floorY - 150 - bp * 48;
        ctx.globalAlpha = 1 - bp;
        ctx.beginPath(); ctx.arc(ox, oy, 5 + (i % 3) * 2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }

  // =========================================================================
  // SEPARATE BATHROOM — SHOWER AREA, STEAM, BUCKET, TOWEL
  // =========================================================================
  function drawBathroom(ctx, w, h, t, opts = {}) {
    const { charX = w * 0.56, walking = false, facing = 1, bathing = false, isDressed = false, clockText = '8:12 AM' } = opts;
    const floorY = h * 0.72;

    drawTiledWall(ctx, w, floorY, '#CCFBF1', '#99F6E4', 'rgba(13,148,136,0.2)');
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(0, floorY, w, h - floorY);

    ctx.fillStyle = '#0F766E';
    roundRect(ctx, w * 0.5 - 88, 68, 176, 30, 999); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 13px "Fredoka", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🚿 BATHROOM', w * 0.5, 83);

    drawDoorway(ctx, 26, floorY - 210, 88, 210, 'BEDROOM');
    drawWallClock(ctx, w * 0.22, h * 0.2, 28, clockText);

    // Shower enclosure on right-center
    const sx = w * 0.58;
    ctx.fillStyle = '#F0FDFA'; ctx.strokeStyle = '#0F766E'; ctx.lineWidth = 4;
    roundRect(ctx, sx - 110, floorY - 256, 220, 260, 12); ctx.fill(); ctx.stroke();

    // Showerhead & chrome pipe
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx + 80, floorY - 60); ctx.lineTo(sx + 80, floorY - 228); ctx.lineTo(sx + 10, floorY - 228); ctx.stroke();
    ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(sx - 18, floorY - 210); ctx.lineTo(sx + 36, floorY - 210); ctx.lineTo(sx + 20, floorY - 226); ctx.lineTo(sx - 2, floorY - 226); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Shampoo shelf + bucket + mug
    ctx.fillStyle = '#FFFFFF'; roundRect(ctx, sx - 96, floorY - 122, 66, 9, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#A855F7'; roundRect(ctx, sx - 86, floorY - 150, 16, 28, 4); ctx.fill();
    ctx.fillStyle = '#F59E0B'; roundRect(ctx, sx - 62, floorY - 144, 16, 22, 4); ctx.fill();
    // Indian Bucket & Mug
    ctx.fillStyle = '#0EA5E9'; ctx.strokeStyle = '#075985'; ctx.lineWidth = 2.5;
    roundRect(ctx, sx + 48, floorY - 46, 46, 44, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FACC15'; roundRect(ctx, sx + 22, floorY - 24, 20, 22, 4); ctx.fill(); ctx.stroke();

    // Student walking / standing in shower
    window.CharactersArt.drawSideStudent(ctx, charX, floorY - 6, Math.min(1.26, h / 540), t, {
      isDressed: false,
      facing,
      walking,
      action: 'idle',
      holdingBag: false
    });

    // Shower Curtain + Water Spray + Steam Animation during Bath!
    if (bathing) {
      ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 3;
      ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 140;
      for (let rx = -14; rx <= 26; rx += 10) {
        ctx.beginPath(); ctx.moveTo(sx + rx, floorY - 208); ctx.lineTo(sx + rx, floorY - 8); ctx.stroke();
      }
      ctx.setLineDash([]);

      // Frosted privacy curtain slides across student
      ctx.fillStyle = 'rgba(204,251,241,0.88)';
      ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 3.5;
      roundRect(ctx, sx - 102, floorY - 196, 178, 192, 12); ctx.fill(); ctx.stroke();

      // Steam & soap bubbles rising!
      ctx.fillStyle = 'rgba(255,255,255,0.86)';
      for (let i = 0; i < 8; i++) {
        const bx = sx - 76 + i * 24 + Math.sin(t * 4 + i) * 6;
        const by = floorY - 206 - ((t * 36 + i * 18) % 52);
        ctx.beginPath(); ctx.arc(bx, by, 12 + (i % 3) * 4, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // =========================================================================
  // SEPARATE KITCHEN & DINING AREA — TABLE, CHAIR, FRIDGE, COUNTER, BREAKFAST
  // =========================================================================
  function drawKitchenDining(ctx, w, h, t, opts = {}) {
    const { charX = w * 0.44, walking = false, seated = false, eating = false, facing = 1, isDressed = false, clockText = '8:22 AM' } = opts;
    const floorY = h * 0.72;

    // Warm peach kitchen walls
    const wallG = ctx.createLinearGradient(0, 0, 0, floorY);
    wallG.addColorStop(0, '#FFEDD5');
    wallG.addColorStop(1, '#FED7AA');
    ctx.fillStyle = wallG; ctx.fillRect(0, 0, w, floorY);

    // Tile backsplash
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(w * 0.56, floorY - 170, w * 0.4, 80);
    ctx.strokeStyle = 'rgba(234,88,12,0.18)'; ctx.lineWidth = 1.4;
    for (let tx = w * 0.56; tx < w * 0.96; tx += 34) {
      ctx.beginPath(); ctx.moveTo(tx, floorY - 170); ctx.lineTo(tx, floorY - 90); ctx.stroke();
    }

    // Warm wooden floor
    ctx.fillStyle = '#B45309'; ctx.fillRect(0, floorY, w, h - floorY);
    ctx.strokeStyle = 'rgba(69,26,3,0.22)'; ctx.lineWidth = 2;
    for (let gy = floorY + 26; gy < h; gy += 32) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    ctx.fillStyle = '#EA580C';
    roundRect(ctx, w * 0.5 - 115, 68, 230, 30, 999); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 13px "Fredoka", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🍳 KITCHEN & DINING', w * 0.5, 83);

    drawDoorway(ctx, 24, floorY - 210, 88, 210, 'BEDROOM');
    drawWallClock(ctx, w * 0.24, h * 0.2, 28, clockText);

    // Refrigerator (far right)
    const fx = w * 0.84;
    ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#0369A1'; ctx.lineWidth = 3;
    roundRect(ctx, fx, floorY - 220, 92, 222, 12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx, floorY - 142); ctx.lineTo(fx + 92, floorY - 142); ctx.stroke();
    ctx.fillStyle = '#64748B';
    roundRect(ctx, fx + 10, floorY - 186, 8, 32, 3); ctx.fill();
    roundRect(ctx, fx + 10, floorY - 122, 8, 46, 3); ctx.fill();

    // Kitchen Counter + Stove + Cabinets
    const kx = w * 0.56;
    ctx.fillStyle = '#78350F'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2.8;
    roundRect(ctx, kx, floorY - 96, w * 0.25, 98, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#334155';
    roundRect(ctx, kx - 6, floorY - 104, w * 0.25 + 12, 14, 4); ctx.fill(); ctx.stroke();
    // Upper kitchen cabinets
    ctx.fillStyle = '#92400E';
    roundRect(ctx, kx + 10, floorY - 246, w * 0.23, 62, 6); ctx.fill(); ctx.stroke();
    // Boiling kettle & spice jars on counter
    ctx.fillStyle = '#CBD5E1'; roundRect(ctx, kx + 26, floorY - 134, 34, 30, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FACC15'; roundRect(ctx, kx + 86, floorY - 128, 18, 24, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#EF4444'; roundRect(ctx, kx + 112, floorY - 126, 18, 22, 4); ctx.fill(); ctx.stroke();
    // Hanging stainless steel utensils rack!
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(kx + 18, floorY - 166); ctx.lineTo(kx + 146, floorY - 166); ctx.stroke();
    ctx.fillStyle = '#94A3B8';
    [32, 60, 88, 116].forEach((ux, ui) => {
      ctx.fillRect(kx + ux, floorY - 166, 5, 22 + (ui % 2) * 6);
      ctx.beginPath(); ctx.arc(kx + ux + 2.5, floorY - 140 + (ui % 2) * 6, 7, 0, Math.PI * 2); ctx.fill();
    });

    // Dining Chair (behind student)
    const chairX = w * 0.34;
    ctx.fillStyle = '#92400E'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2.8;
    roundRect(ctx, chairX - 30, floorY - 110, 14, 110, 4); ctx.fill(); ctx.stroke(); // backrest
    roundRect(ctx, chairX - 28, floorY - 52, 52, 12, 4); ctx.fill(); ctx.stroke();  // seat
    ctx.fillRect(chairX + 12, floorY - 42, 10, 44); // front leg

    // Student walking -> sitting in dining chair -> eating -> standing up!
    window.CharactersArt.drawSideStudent(ctx, charX, floorY - 6, Math.min(1.26, h / 540), t, {
      isDressed,
      facing,
      walking,
      seated,
      action: eating ? 'eat' : 'idle',
      holdingBag: isDressed && !seated
    });

    // Dining Table in front of student with delicious breakfast!
    const tx = w * 0.43;
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 3;
    roundRect(ctx, tx - 56, floorY - 78, 152, 16, 6); ctx.fill(); ctx.stroke();
    ctx.fillRect(tx - 40, floorY - 62, 12, 64);
    ctx.fillRect(tx + 68, floorY - 62, 12, 64);

    // Plate of Idlis, Toast & Steaming Chai on Table
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(tx + 4, floorY - 82, 30, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FEF9C3'; ctx.strokeStyle = '#B45309';
    roundRect(ctx, tx - 14, floorY - 96, 22, 15, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFBEB';
    ctx.beginPath(); ctx.ellipse(tx + 18, floorY - 86, 10, 6, 0, 0, Math.PI * 2); ctx.fill();
    // Chai cup
    ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#78350F';
    roundRect(ctx, tx + 50, floorY - 98, 18, 20, 4); ctx.fill(); ctx.stroke();
    // Steam
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
    for (let s = 0; s < 2; s++) {
      const sx = tx + 5 + s * 54;
      ctx.beginPath();
      ctx.moveTo(sx, floorY - 102);
      ctx.quadraticCurveTo(sx + Math.sin(t * 3 + s) * 6, floorY - 116, sx, floorY - 130);
      ctx.stroke();
    }
  }

  // =========================================================================
  // BOARDING SEQUENCES (BICYCLE, BUS, AUTO)
  // =========================================================================
  function drawBoardingScene(ctx, w, h, t, transportId, progress, isDressed) {
    // Sunny Indian morning street outside home
    window.BackgroundsArt.drawStartMorning(ctx, w, h, t * 0.2);
    const groundY = h * 0.78;

    // Concrete pavement foreground
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(0, groundY - 22, w, h - groundY + 22);
    ctx.fillStyle = '#475569';
    ctx.fillRect(0, groundY + 12, w, h - groundY);

    // Home porch pillar on left
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 3;
    ctx.fillRect(0, groundY - 240, 128, 240); ctx.strokeRect(0, groundY - 240, 128, 240);
    drawDoorway(ctx, 22, groundY - 190, 82, 190, 'HOME');

    if (transportId === 'bicycle') {
      const bikeX = progress < 0.5 ? w * 0.44 : w * 0.44 + (progress - 0.5) * w * 0.9;
      const bikeY = groundY + 6;
      // Side-view Bicycle
      drawSideBicycle(ctx, bikeX, bikeY, 1.35, progress >= 0.5 ? t * 10 : 0);

      if (progress < 0.42) {
        const u = progress / 0.42;
        const cx = 92 + u * (bikeX - 112);
        window.CharactersArt.drawSideStudent(ctx, cx, groundY - 4, 1.15, t, { isDressed, walking: true, holdingBag: true });
      } else {
        // Seated on bicycle pedaling!
        window.CharactersArt.drawSideStudent(ctx, bikeX - 8, bikeY - 24, 1.05, t, {
          isDressed,
          seated: true,
          walking: false,
          holdingBag: true
        });
      }
    } else if (transportId === 'bus') {
      // Bus Stop Shelter
      const stopX = w * 0.48;
      ctx.fillStyle = '#0284C7'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 3;
      ctx.fillRect(stopX - 96, groundY - 150, 192, 18); ctx.strokeRect(stopX - 96, groundY - 150, 192, 18);
      ctx.fillRect(stopX - 86, groundY - 132, 10, 132);
      ctx.fillRect(stopX + 76, groundY - 132, 10, 132);
      ctx.fillStyle = '#FEF08A';
      roundRect(ctx, stopX - 58, groundY - 178, 116, 26, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 12px "Fredoka", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('BUS STOP', stopX, groundY - 165);

      // Bus pulls in -> waits with door open -> drives off!
      let busX = stopX + 60;
      if (progress < 0.28) busX = w + 180 - (progress / 0.28) * (w + 180 - (stopX + 60));
      else if (progress > 0.72) busX = stopX + 60 + ((progress - 0.72) / 0.28) * (w * 0.85);

      drawSideBusWithDriver(ctx, busX, groundY + 14, 1.28, t, {
        doorOpen: progress >= 0.28 && progress <= 0.72,
        passengerVisible: progress >= 0.6
      });

      // Student walks up to bus steps & enters!
      if (progress < 0.6) {
        const u = Math.max(0, (progress - 0.22) / 0.36);
        const cx = 92 + u * (busX - 115 - 92);
        const stepUp = u > 0.8 ? (u - 0.8) * 90 : 0;
        window.CharactersArt.drawSideStudent(ctx, cx, groundY - 4 - stepUp, 1.05, t, {
          isDressed,
          walking: progress >= 0.22,
          holdingBag: true
        });
      }
    } else if (transportId === 'auto') {
      // Auto stand sign
      ctx.fillStyle = '#16A34A'; ctx.strokeStyle = '#052E16'; ctx.lineWidth = 2.5;
      roundRect(ctx, w * 0.42 - 58, groundY - 122, 116, 26, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FEF08A';
      ctx.font = '800 11px "Fredoka", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('AUTO STAND', w * 0.42, groundY - 109);

      let autoX = w * 0.5;
      if (progress > 0.68) autoX = w * 0.5 + ((progress - 0.68) / 0.32) * (w * 0.8);

      drawSideAutoWithDriver(ctx, autoX, groundY + 12, 1.38, t, {
        passengerVisible: progress >= 0.56,
        isDressed
      });

      if (progress < 0.56) {
        const u = progress / 0.56;
        const cx = 92 + u * (autoX - 40 - 92);
        window.CharactersArt.drawSideStudent(ctx, cx, groundY - 4, 1.12, t, {
          isDressed,
          walking: true,
          holdingBag: true
        });
      }
    }
  }

  function drawSideBicycle(ctx, x, y, scale, wheelRot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    [-34, 34].forEach((wx) => {
      ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(wx, -18, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 4; i++) {
        const a = wheelRot + i * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(wx + Math.cos(a) * 16, -18 + Math.sin(a) * 16);
        ctx.lineTo(wx - Math.cos(a) * 16, -18 - Math.sin(a) * 16);
        ctx.stroke();
      }
    });
    ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, -18); ctx.lineTo(-10, -44); ctx.lineTo(20, -44); ctx.lineTo(34, -18);
    ctx.moveTo(-10, -44); ctx.lineTo(0, -18); ctx.lineTo(20, -44);
    ctx.moveTo(20, -44); ctx.lineTo(24, -58); ctx.lineTo(14, -58);
    ctx.stroke();
    ctx.fillStyle = '#451A03';
    roundRect(ctx, -20, -50, 18, 7, 3); ctx.fill();
    ctx.restore();
  }

  function drawSideBusWithDriver(ctx, x, y, scale, t, opts = {}) {
    const { doorOpen = false, passengerVisible = false } = opts;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Body
    ctx.fillStyle = '#DC2626'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3;
    roundRect(ctx, -148, -112, 296, 98, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FEF3C7';
    roundRect(ctx, -144, -108, 288, 56, 10); ctx.fill();
    ctx.fillStyle = '#FACC15'; ctx.fillRect(-146, -54, 292, 10);

    // Driver window + Driver visibly sitting inside!
    ctx.fillStyle = '#7DD3FC'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2.4;
    roundRect(ctx, 74, -98, 62, 40, 6); ctx.fill(); ctx.stroke();
    window.CharactersArt.drawDriver(ctx, 102, -48, 0.56, t, { uniform: 'bus', steeringAngle: Math.sin(t * 2) * 0.4 });
    // Steering wheel
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(126, -68); ctx.lineTo(132, -52); ctx.stroke();

    // Passenger windows
    for (let wx = -132; wx <= 10; wx += 48) {
      ctx.fillStyle = '#BAE6FD';
      roundRect(ctx, wx, -96, 40, 34, 5); ctx.fill(); ctx.stroke();
      if (passengerVisible && wx === -36) {
        // Our student visibly seated in window seat!
        ctx.fillStyle = '#E0A376';
        ctx.beginPath(); ctx.arc(wx + 20, -76, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1E1B18';
        ctx.beginPath(); ctx.arc(wx + 20, -80, 10.5, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();
        ctx.fillStyle = '#2563EB';
        ctx.fillRect(wx + 8, -68, 24, 6);
      }
    }

    // Folding Door
    ctx.fillStyle = doorOpen ? '#1E293B' : '#991B1B';
    roundRect(ctx, 26, -98, 36, 82, 4); ctx.fill(); ctx.stroke();
    if (doorOpen) {
      ctx.fillStyle = '#64748B';
      ctx.fillRect(28, -28, 32, 6);
      ctx.fillRect(28, -18, 32, 6);
    }

    // Wheels
    [-90, 92].forEach((wx) => {
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, -10, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, -10, 9, 0, Math.PI * 2); ctx.fill();
    });

    ctx.restore();
  }

  function drawSideAutoWithDriver(ctx, x, y, scale, t, opts = {}) {
    const { passengerVisible = false, isDressed = true } = opts;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Lower green body
    ctx.fillStyle = '#16A34A'; ctx.strokeStyle = '#052E16'; ctx.lineWidth = 2.8;
    roundRect(ctx, -64, -48, 128, 34, 10); ctx.fill(); ctx.stroke();

    // Canopy yellow
    ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#713F12';
    ctx.beginPath();
    ctx.moveTo(-62, -48); ctx.lineTo(-54, -92); ctx.quadraticCurveTo(10, -106, 52, -78); ctx.lineTo(64, -48);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Open Cabin interior
    ctx.fillStyle = '#1E293B';
    roundRect(ctx, -44, -84, 82, 36, 6); ctx.fill();

    // Auto Driver in front!
    window.CharactersArt.drawDriver(ctx, 18, -42, 0.56, t, { uniform: 'auto', steeringAngle: Math.sin(t * 3) * 0.4 });
    // Passenger student sitting in rear seat!
    if (passengerVisible) {
      window.CharactersArt.drawSideStudent(ctx, -20, -24, 0.58, t, { isDressed, seated: true, holdingBag: false });
    }

    // Wheels
    [-38, 44].forEach((wx) => {
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, -10, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, -10, 6, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  // =========================================================================
  // DRIVER-CONTROLLED SIDE-SCROLLING CITY RIDE (BUS & AUTO PASSENGER VIEW)
  // =========================================================================
  function drawDriverRideCityView(ctx, w, h, t, opts = {}) {
    const { scrollX = 0, transportId = 'bus', routeId = 'main', isDressed = true, slow = false, progress = 0 } = opts;

    // 1. Vibrant morning sky
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.54);
    sky.addColorStop(0, '#0EA5E9');
    sky.addColorStop(0.65, '#7DD3FC');
    sky.addColorStop(1, '#FEF08A');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h * 0.55);

    // Sun & Clouds
    ctx.fillStyle = '#FEF9C3';
    ctx.beginPath(); ctx.arc(w * 0.8, h * 0.16, 42, 0, Math.PI * 2); ctx.fill();

    // 2. Parallax Indian City Street (Houses, Apartments, Restaurants, Shops, Bus Stops, Trees, Vendors!)
    const groundY = h * 0.64;
    const shops = ['RESTAURANT', 'CHAI', 'BAKERY', 'BOOKS', 'CAFE', 'MEDICAL', 'MARKET', 'FRUITS'];
    const cols = ['#FDE68A', '#FBCFE8', '#BAE6FD', '#BBF7D0', '#FED7AA', '#DDD6FE'];

    const tileW = 190;
    const startIdx = Math.floor(scrollX / tileW);
    const offsetX = -(scrollX % tileW);

    for (let i = -1; i < Math.ceil(w / tileW) + 2; i++) {
      const idx = startIdx + i;
      const bx = offsetX + i * tileW;
      const col = cols[Math.abs(idx) % cols.length];
      const bh = routeId === 'main' ? 195 + (Math.abs(idx * 17) % 70) : 140 + (Math.abs(idx * 13) % 50);

      // Apartment / Shop Building
      ctx.fillStyle = col; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.5;
      ctx.fillRect(bx + 6, groundY - bh, tileW - 18, bh);
      ctx.strokeRect(bx + 6, groundY - bh, tileW - 18, bh);
      ctx.fillStyle = '#0F766E';
      ctx.fillRect(bx + 2, groundY - bh - 10, tileW - 10, 12);

      // Upper windows
      ctx.fillStyle = '#38BDF8';
      for (let wy = groundY - bh + 22; wy < groundY - 82; wy += 36) {
        for (let wx = bx + 20; wx < bx + tileW - 36; wx += 42) {
          ctx.fillRect(wx, wy, 24, 24);
          ctx.strokeRect(wx, wy, 24, 24);
        }
      }

      // Signboard
      ctx.fillStyle = '#FEF08A'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.8;
      ctx.fillRect(bx + 18, groundY - 68, tileW - 42, 22);
      ctx.strokeRect(bx + 18, groundY - 68, tileW - 42, 22);
      ctx.fillStyle = '#78350F';
      ctx.font = '800 11px "Nunito", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(shops[Math.abs(idx) % shops.length], bx + tileW / 2 - 4, groundY - 57);

      // Colorful Street Vendor Umbrella Cart every 3rd block!
      if (Math.abs(idx) % 3 === 0) {
        ctx.fillStyle = '#EA580C';
        ctx.beginPath(); ctx.arc(bx + 42, groundY - 40, 22, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#FDE047';
        roundRect(ctx, bx + 22, groundY - 24, 40, 24, 4); ctx.fill(); ctx.stroke();
      }
      // Lush Neem Tree every 2nd block
      if (Math.abs(idx) % 2 === 1) {
        ctx.fillStyle = '#78350F'; ctx.fillRect(bx + 14, groundY - 68, 12, 68);
        ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.arc(bx + 20, groundY - 82, 34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4ADE80'; ctx.beginPath(); ctx.arc(bx + 12, groundY - 92, 18, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Sidewalk & asphalt road
    ctx.fillStyle = '#E2E8F0'; ctx.fillRect(0, groundY, w, 24);
    ctx.fillStyle = '#475569'; ctx.fillRect(0, groundY + 24, w, h - groundY);
    ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 6;
    ctx.setLineDash([44, 34]); ctx.lineDashOffset = scrollX * 1.15;
    ctx.beginPath(); ctx.moveTo(0, groundY + (h - groundY) * 0.56); ctx.lineTo(w, groundY + (h - groundY) * 0.56); ctx.stroke();
    ctx.setLineDash([]);

    // Passing traffic outside!
    const carX = ((w + 260) - ((scrollX * 1.4) % (w + 480)));
    window.VehiclesArt.drawCar(ctx, carX, groundY + 72, 0.72, { isFront: true, color: '#3B82F6' });
    const otherAutoX = ((scrollX * 0.9) % (w + 380)) - 140;
    window.VehiclesArt.drawAuto(ctx, otherAutoX, groundY + 88, 0.65, { isFront: true });

    // Distant SCHOOL banner appearing near end of ride
    if (progress > 0.85) {
      const sx = w * 0.88 - (progress - 0.85) * 400;
      ctx.fillStyle = '#1E3A8A'; ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 3;
      roundRect(ctx, sx, groundY - 120, 120, 38, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FEF08A'; ctx.font = '900 18px "Fredoka", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('SCHOOL', sx + 60, groundY - 101);
    }

    // 3. Draw the actual Driver-Controlled Vehicle in Foreground with Student Seated as Passenger!
    const bounce = Math.sin(t * (slow ? 4 : 18)) * (slow ? 1 : 2.8);
    if (transportId === 'bus') {
      drawSideBusWithDriver(ctx, w * 0.46, groundY + 120 + bounce, Math.min(1.65, w / 680), t, {
        doorOpen: false,
        passengerVisible: true
      });
    } else {
      drawSideAutoWithDriver(ctx, w * 0.46, groundY + 124 + bounce, Math.min(1.9, w / 580), t, {
        passengerVisible: true,
        isDressed
      });
    }
  }

  // =========================================================================
  // SCHOOL GATE ENTRANCE (NO SPECIFIC NAME — ONLY "SCHOOL"!)
  // =========================================================================
  function drawSchoolGateScene(ctx, w, h, t, progress = 0, isDressed = true, isLate = false) {
    // Sunny sky
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.56);
    sky.addColorStop(0, isLate ? '#38BDF8' : '#0EA5E9');
    sky.addColorStop(0.65, isLate ? '#FDBA74' : '#7DD3FC');
    sky.addColorStop(1, '#FEF08A');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h * 0.56);

    const groundY = h * 0.58;
    // School main building
    const bW = Math.min(540, w * 0.62);
    const bH = Math.min(200, h * 0.31);
    const bX = w / 2 - bW / 2;
    const bY = groundY - bH + 14;
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 3;
    roundRect(ctx, bX, bY, bW, bH, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#B91C1C'; ctx.fillRect(bX - 10, bY - 14, bW + 20, 18);
    // Classroom doorway on building
    ctx.fillStyle = '#78350F';
    roundRect(ctx, w / 2 - 34, groundY - 76, 68, 76, 6); ctx.fill();
    ctx.fillStyle = '#1E293B';
    roundRect(ctx, w / 2 - 26, groundY - 68, 52, 68, 4); ctx.fill();
    // Windows
    for (let wx = bX + 34; wx < bX + bW - 50; wx += 58) {
      if (Math.abs(wx + 17 - w / 2) < 52) continue;
      ctx.fillStyle = '#7DD3FC'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2;
      roundRect(ctx, wx, bY + 34, 34, 42, 10); ctx.fill(); ctx.stroke();
    }

    // Courtyard lawn & paved path
    ctx.fillStyle = '#4ADE80'; ctx.fillRect(0, groundY, w, h - groundY);
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 110, groundY);
    ctx.lineTo(w / 2 + 110, groundY);
    ctx.lineTo(w / 2 + 230, h);
    ctx.lineTo(w / 2 - 230, h);
    ctx.closePath(); ctx.fill();

    // Compound Wall & Pillars + Bougainvillea Bushes
    ctx.fillStyle = '#FED7AA'; ctx.strokeStyle = '#9A3412'; ctx.lineWidth = 3;
    ctx.fillRect(0, groundY - 38, w / 2 - 140, 62); ctx.strokeRect(0, groundY - 38, w / 2 - 140, 62);
    ctx.fillRect(w / 2 + 140, groundY - 38, w / 2, 62); ctx.strokeRect(w / 2 + 140, groundY - 38, w / 2, 62);
    // Green shrubs & pink flowers along school compound wall
    [w * 0.14, w * 0.24, w * 0.76, w * 0.86].forEach((bx) => {
      ctx.fillStyle = '#16A34A';
      ctx.beginPath(); ctx.arc(bx, groundY + 20, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#EC4899';
      ctx.beginPath(); ctx.arc(bx - 6, groundY + 12, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(bx + 8, groundY + 16, 4.5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#DC2626'; ctx.strokeStyle = '#7F1D1D';
    roundRect(ctx, w / 2 - 154, groundY - 124, 34, 152, 4); ctx.fill(); ctx.stroke();
    roundRect(ctx, w / 2 + 120, groundY - 124, 34, 152, 4); ctx.fill(); ctx.stroke();

    // Arch Banner: ONLY "SCHOOL"
    ctx.fillStyle = '#1E3A8A'; ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 4;
    roundRect(ctx, w / 2 - 140, groundY - 160, 280, 44, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.font = '900 22px "Fredoka", "Nunito", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('SCHOOL', w / 2, groundY - 138);

    // Guard
    window.CharactersArt.drawSecurityGuard(ctx, w / 2 - 138, groundY + 72, 1.0, t, isLate ? 'strict' : 'happy');

    // Other students walking into school
    window.CharactersArt.drawPedestrian(ctx, w / 2 + 92, groundY + 46, 0.9, t, { shirt: '#EC4899', walking: true, seed: 1 });

    // Our Student walking from foreground through gate toward classroom door!
    const p = Math.min(1, Math.max(0, progress));
    const sy = h * 0.94 - p * (h * 0.94 - (groundY + 12));
    const sc = 1.25 - p * 0.56;
    window.CharactersArt.drawRunnerPlayer(ctx, w / 2, sy, sc, t, {
      transport: 'walk',
      isDressed,
      speedRatio: 0.7
    });
  }

  // =========================================================================
  // CLASSROOM INTERIOR — TEACHER, DESKS, CLOCK, WALK TO DESK & SIT DOWN!
  // =========================================================================
  function drawClassroomScene(ctx, w, h, t, opts = {}) {
    const {
      progress = 0, // 0..0.35 enter door -> 0.35..0.72 walk to desk -> 0.72..1.0 sitting on chair!
      clockText = '8:45 AM',
      isDressed = true,
      isLate = false,
      seatedDone = false
    } = opts;

    const floorY = h * 0.68;

    // Cream classroom wall
    const wg = ctx.createLinearGradient(0, 0, 0, floorY);
    wg.addColorStop(0, '#FEF9C3');
    wg.addColorStop(1, '#FDE68A');
    ctx.fillStyle = wg; ctx.fillRect(0, 0, w, floorY);

    // Wooden baseboard & tiled floor
    ctx.fillStyle = '#92400E'; ctx.fillRect(0, floorY - 12, w, 12);
    ctx.fillStyle = '#E2E8F0'; ctx.fillRect(0, floorY, w, h - floorY);
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    for (let x = 0; x < w; x += 64) { ctx.beginPath(); ctx.moveTo(x, floorY); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = floorY; y < h; y += 36) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

    // Classroom entrance door on left
    drawDoorway(ctx, 28, floorY - 216, 92, 216, 'CLASS');

    // Green Chalkboard center
    const cbW = Math.min(420, w * 0.44);
    const cbX = w * 0.5 - cbW * 0.5;
    const cbY = h * 0.14;
    ctx.fillStyle = '#14532D'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 10;
    roundRect(ctx, cbX, cbY, cbW, 148, 8); ctx.fill(); ctx.stroke();
    // Chalk tray & duster
    ctx.fillStyle = '#78350F';
    ctx.fillRect(cbX + 20, cbY + 142, cbW - 40, 10);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cbX + 60, cbY + 137, 16, 5);
    ctx.fillStyle = '#FACC15'; ctx.fillRect(cbX + 86, cbY + 137, 14, 5);
    ctx.fillStyle = '#D97706'; ctx.fillRect(cbX + cbW - 108, cbY + 133, 30, 10);
    // Sunlit Classroom Window on left-mid wall
    ctx.fillStyle = '#BAE6FD'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 5;
    roundRect(ctx, cbX - 144, cbY + 12, 82, 112, 8); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cbX - 103, cbY + 12); ctx.lineTo(cbX - 103, cbY + 124); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cbX - 144, cbY + 68); ctx.lineTo(cbX - 62, cbY + 68); ctx.stroke();
    // Educational Wall Chart on right
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 3;
    roundRect(ctx, cbX + cbW + 18, cbY + 28, 66, 86, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2563EB'; ctx.fillRect(cbX + cbW + 26, cbY + 42, 50, 8);
    ctx.fillStyle = '#16A34A'; ctx.fillRect(cbX + cbW + 26, cbY + 60, 50, 8);
    ctx.fillStyle = '#F59E0B'; ctx.fillRect(cbX + cbW + 26, cbY + 78, 50, 8);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = '700 19px "Fredoka", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('MORNING ATTENDANCE', cbX + cbW / 2, cbY + 50);
    ctx.fillStyle = '#FEF08A';
    ctx.font = '800 18px "Nunito", sans-serif';
    ctx.fillText('DEADLINE: 9:00 AM', cbX + cbW / 2, cbY + 94);

    // Wall Clock showing EXACT arrival time!
    drawWallClock(ctx, w * 0.82, h * 0.2, 34, clockText);
    ctx.fillStyle = isLate ? '#DC2626' : '#15803D';
    roundRect(ctx, w * 0.82 - 48, h * 0.2 + 42, 96, 22, 999); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 11px "Nunito", sans-serif';
    ctx.fillText(clockText, w * 0.82, h * 0.2 + 53);

    // Teacher standing near board with register
    window.CharactersArt.drawTeacher(ctx, cbX - 42, floorY + 8, 1.05, t, isLate ? 'strict' : 'normal');

    // Back row classmates already seated
    const mateXs = [w * 0.28, w * 0.44, w * 0.72];
    mateXs.forEach((mx, i) => {
      // Desk behind classmate
      ctx.fillStyle = '#92400E'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2.4;
      roundRect(ctx, mx - 38, floorY + 4, 76, 16, 4); ctx.fill(); ctx.stroke();
      ctx.fillRect(mx - 30, floorY + 20, 8, 38);
      ctx.fillRect(mx + 22, floorY + 20, 8, 38);
      window.CharactersArt.drawPedestrian(ctx, mx, floorY + 12, 0.78, t, {
        shirt: ['#EC4899', '#10B981', '#3B82F6'][i],
        walking: false,
        seed: i
      });
    });

    // Our Student's EMPTY Desk & Chair (front-right center)
    const deskX = w * 0.58;
    const chairX = deskX - 38;
    const seatY = floorY + 96;

    // Chair
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2.6;
    roundRect(ctx, chairX - 24, seatY - 62, 12, 68, 4); ctx.fill(); ctx.stroke();
    roundRect(ctx, chairX - 22, seatY - 26, 44, 12, 4); ctx.fill(); ctx.stroke();
    ctx.fillRect(chairX + 10, seatY - 16, 8, 34);

    // Calculate student position through the 3 steps!
    let sx = 72;
    let walking = true;
    let seated = false;
    let action = 'idle';

    if (progress < 0.72) {
      const u = Math.min(1, progress / 0.72);
      sx = 72 + u * (chairX + 4 - 72);
      walking = true;
    } else {
      sx = chairX + 4;
      walking = false;
      seated = true;
      action = seatedDone ? (isLate ? 'sad' : 'cheer') : 'idle';
    }

    window.CharactersArt.drawSideStudent(ctx, sx, seatY + 10, 1.15, t, {
      isDressed,
      facing: 1,
      walking,
      seated,
      action,
      holdingBag: !seated
    });

    // Foreground wooden desk right in front of student's chair!
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 3;
    roundRect(ctx, deskX - 18, seatY - 52, 92, 16, 5); ctx.fill(); ctx.stroke();
    ctx.fillRect(deskX - 10, seatY - 36, 10, 56);
    ctx.fillRect(deskX + 56, seatY - 36, 10, 56);
    // Open notebook waiting on desk
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
    roundRect(ctx, deskX + 6, seatY - 60, 40, 9, 2); ctx.fill(); ctx.stroke();

    // Confetti ONLY once seated on time!
    if (seatedDone && !isLate) {
      const colors = ['#FACC15', '#EF4444', '#22C55E', '#3B82F6', '#EC4899'];
      for (let i = 0; i < 36; i++) {
        const cx = (i * 73 + t * (28 + (i % 5) * 8)) % w;
        const cy = (i * 41 + t * (85 + (i % 4) * 26)) % (h * 0.9);
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 4 + i);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(-5, -3, 10, 6);
        ctx.restore();
      }
    }
  }

  return {
    drawRestroom,
    drawBathroom,
    drawKitchenDining,
    drawBoardingScene,
    drawDriverRideCityView,
    drawSchoolGateScene,
    drawClassroomScene
  };
})();
