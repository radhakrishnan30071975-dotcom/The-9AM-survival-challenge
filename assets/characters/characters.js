// Realistic Cartoon-Style Human Characters for "The 9 AM Survival Challenge"
// Original student character ("Aarav") + Security Guard + Pedestrians + College Students

window.CharactersArt = (() => {
  const { roundRect } = window.ObjectsArt;

  function getOutfit(isDressed) {
    if (isDressed) {
      return {
        shirt: '#2563EB',
        shirtDark: '#1D4ED8',
        collar: '#FFFFFF',
        stripe: '#FACC15',
        pants: '#1E293B',
        pantsDark: '#0F172A',
        shoe: '#DC2626',
        shoeSole: '#FFFFFF',
        hasBag: true
      };
    }
    // Pajama / casual morning tee when player skips GET READY!
    return {
      shirt: '#93C5FD',
      shirtDark: '#60A5FA',
      collar: '#DBEAFE',
      stripe: '#FFFFFF',
      pants: '#475569',
      pantsDark: '#334155',
      shoe: '#10B981',
      shoeSole: '#F8FAFC',
      hasBag: true
    };
  }

  // Sleeping character tucked inside bed (for Scene 1)
  function drawSleepingStudent(ctx, x, y, scale, t, options = {}) {
    const { wakeProgress = 0 } = options; // 0 = sleeping flat, 0.5 = sitting up, 1 = standing beside bed
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    if (wakeProgress < 0.05) {
      // Lying down on pillow under blanket, gentle breathing
      const breath = Math.sin(t * 2.2) * 2.5;
      // Head on pillow
      ctx.save();
      ctx.translate(-52, -16);
      ctx.rotate(-0.18);
      // Hair back
      ctx.fillStyle = '#1E1B18';
      ctx.beginPath();
      ctx.arc(-4, -3, 21, 0, Math.PI * 2);
      ctx.fill();
      // Face
      ctx.fillStyle = '#E0A376';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, 18.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Messy morning hair tufts
      ctx.fillStyle = '#1E1B18';
      ctx.beginPath();
      ctx.arc(-2, -6, 18.5, Math.PI * 0.85, Math.PI * 2.02);
      ctx.lineTo(14, -10);
      ctx.quadraticCurveTo(6, -24, -10, -24);
      ctx.quadraticCurveTo(-24, -16, -20, -2);
      ctx.closePath();
      ctx.fill();
      // Closed sleeping eyes (curved arcs)
      ctx.strokeStyle = '#3F1D0B';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(-4, 2, 4, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(8, 3, 4, 0.2, Math.PI - 0.2); ctx.stroke();
      // Sleepy rosy cheek & tiny open mouth
      ctx.fillStyle = 'rgba(244,63,94,0.28)';
      ctx.beginPath(); ctx.ellipse(-7, 7, 4, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(10, 8, 4, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9A3412';
      ctx.beginPath(); ctx.ellipse(2, 10, 3, 2.2 + Math.abs(breath) * 0.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Arm flopped over blanket
      ctx.fillStyle = '#93C5FD';
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 2.2;
      roundRect(ctx, -28, -4 + breath * 0.6, 36, 14, 7);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E0A376';
      ctx.beginPath(); ctx.arc(10, 3 + breath * 0.6, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Floating "Zzz"
      ctx.fillStyle = '#1E3A8A';
      ctx.font = '800 18px "Fredoka", sans-serif';
      for (let i = 0; i < 3; i++) {
        const phase = (t * 0.7 + i * 0.33) % 1;
        ctx.globalAlpha = Math.sin(phase * Math.PI);
        ctx.font = `800 ${12 + i * 5}px "Fredoka", sans-serif`;
        ctx.fillText('Z', -60 + phase * 32 + i * 8, -42 - phase * 42);
      }
      ctx.globalAlpha = 1;
    } else if (wakeProgress < 0.75) {
      // Transition: lying -> sitting up and stretching!
      const p = Math.min(1, (wakeProgress - 0.05) / 0.55);
      const sitAngle = -Math.PI * 0.42 * (1 - p);
      ctx.save();
      ctx.translate(-12, 10);
      ctx.rotate(sitAngle);

      // Torso in pajama shirt
      ctx.fillStyle = '#93C5FD';
      ctx.strokeStyle = '#1E3A8A';
      ctx.lineWidth = 2.4;
      roundRect(ctx, -20, -56, 40, 56, 14);
      ctx.fill(); ctx.stroke();
      // Stripes
      ctx.fillStyle = '#DBEAFE';
      ctx.fillRect(-19, -40, 38, 6);
      ctx.fillRect(-19, -24, 38, 6);

      // Arms rubbing eyes / yawning stretch
      const armRaise = Math.sin(p * Math.PI) * 18;
      ctx.strokeStyle = '#93C5FD';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-18, -42); ctx.lineTo(-36, -24 - armRaise); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18, -42); ctx.lineTo(36, -24 - armRaise); ctx.stroke();
      ctx.fillStyle = '#E0A376';
      ctx.beginPath(); ctx.arc(-36, -24 - armRaise, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(36, -24 - armRaise, 7, 0, Math.PI * 2); ctx.fill();

      // Head
      ctx.translate(0, -76);
      ctx.fillStyle = '#E0A376';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2.3;
      ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Messy hair
      ctx.fillStyle = '#1E1B18';
      ctx.beginPath();
      ctx.arc(0, -5, 21.5, Math.PI * 0.85, Math.PI * 2.15);
      ctx.lineTo(18, -16);
      ctx.lineTo(6, -28);
      ctx.lineTo(-6, -22);
      ctx.lineTo(-16, -26);
      ctx.closePath();
      ctx.fill();
      // Shocked wide awake eyes!
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.ellipse(-7, 2, 5.2, 5.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(7, 2, 5.2, 5.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E1B18';
      ctx.beginPath(); ctx.arc(-7, 3, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(7, 3, 2.5, 0, Math.PI * 2); ctx.fill();
      // Surprised "O" yawn mouth
      ctx.fillStyle = '#9A3412';
      ctx.beginPath(); ctx.ellipse(0, 12, 4.5, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  // Front-facing standing cartoon student (Scene 2 Tasks & Scene 6 Arrival)
  function drawFrontStudent(ctx, x, y, scale, t, options = {}) {
    const {
      isDressed = false,
      action = 'idle', // 'idle', 'brush', 'bath', 'ready', 'breakfast', 'cheer', 'panic', 'sad'
      actionProgress = 0,
      holdingBag = true
    } = options;

    const outfit = getOutfit(isDressed);
    const breath = Math.sin(t * 3.1) * 2;
    const blink = (Math.sin(t * 0.9) > 0.97 && action !== 'panic');

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Shadow on floor
    ctx.fillStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 30, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cheer jump offset
    let bodyY = 0;
    if (action === 'cheer') bodyY = -Math.abs(Math.sin(t * 7.5)) * 18;
    if (action === 'ready') bodyY = -Math.abs(Math.sin(actionProgress * Math.PI * 2)) * 12;
    ctx.translate(0, bodyY);

    // Backpack straps/peek behind shoulders
    if (holdingBag && isDressed) {
      ctx.fillStyle = '#DC2626';
      ctx.strokeStyle = '#7F1D1D';
      ctx.lineWidth = 2.4;
      roundRect(ctx, -28, -98 + breath, 56, 48, 12);
      ctx.fill(); ctx.stroke();
    }

    // Legs
    const legSwing = action === 'cheer' ? Math.sin(t * 7.5) * 6 : 0;
    ctx.fillStyle = outfit.pants;
    ctx.strokeStyle = outfit.pantsDark;
    ctx.lineWidth = 2.5;
    roundRect(ctx, -18, -46, 15, 42 - legSwing * 0.3, 6);
    ctx.fill(); ctx.stroke();
    roundRect(ctx, 3, -46, 15, 42 + legSwing * 0.3, 6);
    ctx.fill(); ctx.stroke();

    // Shoes
    ctx.fillStyle = outfit.shoe;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2;
    roundRect(ctx, -22, -8, 21, 11, 5); ctx.fill(); ctx.stroke();
    roundRect(ctx, 2, -8, 21, 11, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = outfit.shoeSole;
    ctx.fillRect(-21, -1, 19, 3);
    ctx.fillRect(3, -1, 19, 3);

    // Torso
    const shirtGrad = ctx.createLinearGradient(-22, -100, 22, -44);
    shirtGrad.addColorStop(0, outfit.shirt);
    shirtGrad.addColorStop(1, outfit.shirtDark);
    ctx.fillStyle = shirtGrad;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.6;
    roundRect(ctx, -22, -98 + breath, 44, 56, 12);
    ctx.fill(); ctx.stroke();

    // Collar & stripe
    ctx.fillStyle = outfit.collar;
    ctx.beginPath();
    ctx.moveTo(-10, -98 + breath);
    ctx.lineTo(0, -84 + breath);
    ctx.lineTo(10, -98 + breath);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = outfit.stripe;
    ctx.fillRect(-21, -68 + breath, 42, 6);

    // Backpack straps on front
    if (holdingBag && isDressed) {
      ctx.strokeStyle = '#991B1B';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(-14, -96 + breath); ctx.lineTo(-14, -56 + breath); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -96 + breath); ctx.lineTo(14, -56 + breath); ctx.stroke();
    }

    // Left arm
    const leftArmY = action === 'cheer' ? -136 : action === 'panic' ? -128 : -54 + breath;
    const leftArmX = action === 'cheer' ? -40 : action === 'panic' ? -38 : -30;
    ctx.strokeStyle = outfit.shirt;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-21, -90 + breath);
    ctx.lineTo(leftArmX, leftArmY);
    ctx.stroke();
    ctx.fillStyle = '#E0A376';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(leftArmX, leftArmY, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Right arm (changes by action!)
    let rx = 30, ry = -54 + breath;
    if (action === 'brush') {
      rx = 8 + Math.sin(t * 22) * 8;
      ry = -108 + breath;
    } else if (action === 'breakfast') {
      rx = 8;
      ry = -106 + Math.sin(t * 8) * 9 + breath;
    } else if (action === 'cheer') {
      rx = 40;
      ry = -136;
    } else if (action === 'panic') {
      rx = 38;
      ry = -128;
    }
    ctx.strokeStyle = outfit.shirt;
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(21, -90 + breath);
    ctx.lineTo(rx, ry);
    ctx.stroke();
    ctx.fillStyle = '#E0A376';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(rx, ry, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Neck
    ctx.fillStyle = '#D49263';
    ctx.fillRect(-7, -106 + breath, 14, 12);

    // Head
    ctx.save();
    const headTilt = action === 'sad' ? 0.14 : action === 'brush' ? Math.sin(t * 14) * 0.05 : Math.sin(t * 2) * 0.025;
    ctx.translate(0, -126 + breath);
    ctx.rotate(headTilt);

    // Ears
    ctx.fillStyle = '#E0A376';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(-24, 2, 5.5, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(24, 2, 5.5, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Face shape
    const skinGrad = ctx.createRadialGradient(-6, -8, 4, 0, 0, 28);
    skinGrad.addColorStop(0, '#F3C196');
    skinGrad.addColorStop(1, '#D49263');
    ctx.fillStyle = skinGrad;
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, 24.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Stylish cartoon hair
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath();
    ctx.moveTo(-25, -2);
    ctx.quadraticCurveTo(-28, -26, -6, -30);
    ctx.quadraticCurveTo(10, -34, 24, -18);
    ctx.quadraticCurveTo(28, -8, 24, -2);
    ctx.quadraticCurveTo(14, -16, 4, -14);
    ctx.quadraticCurveTo(-8, -16, -18, -8);
    ctx.closePath();
    ctx.fill();
    // Hair highlight shine
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.ellipse(-4, -22, 10, 4, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows
    ctx.strokeStyle = '#1E1B18';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    if (action === 'sad') {
      ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-4, -5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -8); ctx.lineTo(4, -5); ctx.stroke();
    } else if (action === 'panic') {
      ctx.beginPath(); ctx.moveTo(-14, -11); ctx.lineTo(-4, -13); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -11); ctx.lineTo(4, -13); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-4, -9); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, -8); ctx.lineTo(4, -9); ctx.stroke();
    }

    // Eyes
    if (blink) {
      ctx.strokeStyle = '#1E1B18'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-4, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(12, 0); ctx.stroke();
    } else {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#1E1B18';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(-8.5, 0, 5.2, action === 'panic' ? 6.5 : 5.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(8.5, 0, 5.2, action === 'panic' ? 6.5 : 5.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E1B18';
      ctx.beginPath(); ctx.arc(-8, 0.5, 2.7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(9, 0.5, 2.7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(-9, -0.8, 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(8, -0.8, 1.1, 0, Math.PI * 2); ctx.fill();
    }

    // Rosy cheeks
    ctx.fillStyle = 'rgba(244,63,94,0.22)';
    ctx.beginPath(); ctx.ellipse(-14, 7, 4.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(14, 7, 4.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();

    // Mouth / expression
    if (action === 'brush') {
      // Toothpaste foam!
      ctx.fillStyle = '#F0FDFA';
      ctx.strokeStyle = '#5EEAD4';
      ctx.lineWidth = 1.4;
      [[-6, 11, 5], [0, 12, 6], [6, 11, 5], [-3, 15, 4], [4, 15, 4]].forEach(([bx, by, br]) => {
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else if (action === 'cheer') {
      ctx.fillStyle = '#991B1B';
      ctx.beginPath(); ctx.arc(0, 10, 7.5, 0, Math.PI); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-5, 10, 10, 3);
    } else if (action === 'sad') {
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 17, 7, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    } else if (action === 'panic') {
      ctx.fillStyle = '#7F1D1D';
      ctx.beginPath(); ctx.ellipse(0, 12, 6, 5, 0, 0, Math.PI * 2); ctx.fill();
    } else if (action === 'breakfast') {
      ctx.fillStyle = '#9A3412';
      ctx.beginPath(); ctx.ellipse(0, 11, 5, 3 + Math.abs(Math.sin(t * 10)) * 3, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 8, 7.5, 0.2, Math.PI - 0.2); ctx.stroke();
    }
    ctx.restore();

    // Props for task animations
    if (action === 'brush') {
      ctx.save();
      ctx.translate(rx, ry);
      ctx.fillStyle = '#0EA5E9';
      ctx.strokeStyle = '#0C4A6E';
      ctx.lineWidth = 2;
      roundRect(ctx, -28, -5, 38, 7, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-26, -12, 12, 8);
      ctx.restore();
    } else if (action === 'breakfast') {
      // Yummy toast in hand
      ctx.save();
      ctx.translate(rx, ry - 4);
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 2;
      roundRect(ctx, -12, -10, 22, 18, 4); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else if (action === 'ready') {
      // Magical changing sparkles
      ctx.fillStyle = '#FACC15';
      for (let i = 0; i < 6; i++) {
        const ang = t * 5 + i * Math.PI / 3;
        const sx = Math.cos(ang) * 44;
        const sy = -76 + Math.sin(ang) * 32;
        ctx.beginPath(); ctx.arc(sx, sy, 4 + Math.sin(t * 10 + i) * 2, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.restore();
  }

  // Rear-view running/riding player for Scene 5 Subway Surfers Gameplay!
  function drawRunnerPlayer(ctx, x, y, scale, t, state = {}) {
    const {
      transport = 'walk',
      isDressed = true,
      jumpHeight = 0,
      isSliding = false,
      tilt = 0,
      hitFlash = false,
      hasShield = false,
      speedRatio = 1
    } = state;

    const outfit = getOutfit(isDressed);

    ctx.save();
    ctx.translate(x, y);

    // Ground shadow stays on road & shrinks when jumping!
    const shadowScale = Math.max(0.45, 1 - jumpHeight / 170);
    ctx.fillStyle = `rgba(15, 23, 42, ${0.34 * shadowScale})`;
    ctx.beginPath();
    const shadowW = transport === 'bus' ? 54 : transport === 'auto' ? 40 : transport === 'bike' ? 26 : 24;
    ctx.ellipse(0, 2, shadowW * scale * shadowScale, 9 * scale * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lift character by jump height
    ctx.translate(0, -jumpHeight * scale);
    ctx.scale(scale, scale);

    if (hitFlash && Math.floor(t * 25) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    if (transport === 'auto') {
      const bounce = Math.sin(t * 18) * 1.8;
      window.VehiclesArt.drawAuto(ctx, 0, 0, 1.05, {
        isPlayer: true,
        isFront: false,
        tilt: tilt * 0.7,
        bounce: isSliding ? 6 + bounce : bounce
      });
    } else if (transport === 'bus') {
      const bounce = Math.sin(t * 12) * 1.4;
      window.VehiclesArt.drawBus(ctx, 0, 0, 0.92, {
        isPlayer: true,
        isFront: false,
        color: '#2563EB',
        stripe: '#FACC15',
        tilt: tilt * 0.4,
        bounce: isSliding ? 4 + bounce : bounce,
        label: 'EXPRESS'
      });
    } else if (transport === 'bike') {
      const bounce = Math.sin(t * 22) * 1.6;
      window.VehiclesArt.drawBikeFrame(ctx, 0, 0, 1.08, {
        color: '#E11D48',
        tilt,
        bounce,
        isSliding
      });
      // Rider seated & leaning forward wearing stylish helmet
      ctx.save();
      ctx.rotate(tilt);
      const slideDrop = isSliding ? 18 : 0;
      ctx.translate(0, bounce + slideDrop);
      // Legs flanking bike
      ctx.fillStyle = outfit.pants;
      roundRect(ctx, -20, -48, 12, 28, 5); ctx.fill();
      roundRect(ctx, 8, -48, 12, 28, 5); ctx.fill();
      // Torso
      ctx.fillStyle = outfit.shirt;
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2.4;
      roundRect(ctx, -18, -86, 36, 40, 10); ctx.fill(); ctx.stroke();
      // Backpack
      ctx.fillStyle = '#EF4444';
      ctx.strokeStyle = '#7F1D1D';
      roundRect(ctx, -16, -84, 32, 34, 8); ctx.fill(); ctx.stroke();
      // Helmet head
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#713F12';
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, -104, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-13, -106, 26, 5);
      // Racing stripe on helmet
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(-4, -120, 8, 30);
      ctx.restore();
    } else if (transport === 'bicycle') {
      const pedalPhase = t * (10 + speedRatio * 4);
      const bounce = Math.sin(pedalPhase * 2) * 2;
      window.VehiclesArt.drawBicycleFrame(ctx, 0, 0, 1.06, {
        color: '#0EA5E9',
        tilt: tilt * 1.15,
        bounce
      });
      ctx.save();
      ctx.rotate(tilt * 1.15);
      const slideDrop = isSliding ? 18 : 0;
      ctx.translate(0, bounce + slideDrop);
      // Pedaling legs!
      const lY = -28 + Math.sin(pedalPhase) * 9;
      const rY = -28 - Math.sin(pedalPhase) * 9;
      ctx.fillStyle = outfit.pants;
      roundRect(ctx, -16, -48, 10, lY + 48, 5); ctx.fill();
      roundRect(ctx, 6, -48, 10, rY + 48, 5); ctx.fill();
      // Torso
      ctx.fillStyle = outfit.shirt;
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2.3;
      roundRect(ctx, -17, -86, 34, 40, 10); ctx.fill(); ctx.stroke();
      // Backpack
      ctx.fillStyle = '#EF4444';
      ctx.strokeStyle = '#7F1D1D';
      roundRect(ctx, -15, -83, 30, 32, 8); ctx.fill(); ctx.stroke();
      // Head (back view)
      ctx.fillStyle = '#1E1B18';
      ctx.strokeStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(0, -104, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E0A376';
      ctx.fillRect(-16, -104, 4, 7);
      ctx.fillRect(12, -104, 4, 7);
      ctx.restore();
    } else {
      // WALK / SPRINT ON FOOT — authentic Subway Surfers rear runner animation!
      const stride = t * (13 + speedRatio * 3.5);
      const bob = isSliding ? 0 : Math.abs(Math.sin(stride)) * 6;
      const legL = isSliding ? 0.8 : Math.sin(stride) * 14;
      const legR = isSliding ? -0.4 : -Math.sin(stride) * 14;

      ctx.save();
      ctx.rotate(tilt);

      if (isSliding) {
        // Low agile slide pose!
        ctx.translate(0, 12);
        // Legs tucked forward
        ctx.fillStyle = outfit.pants;
        ctx.strokeStyle = outfit.pantsDark;
        ctx.lineWidth = 2.2;
        roundRect(ctx, -20, -24, 16, 22, 6); ctx.fill(); ctx.stroke();
        roundRect(ctx, 4, -22, 16, 20, 6); ctx.fill(); ctx.stroke();
        // Low tucked torso
        ctx.fillStyle = outfit.shirt;
        ctx.strokeStyle = '#1E293B';
        roundRect(ctx, -20, -54, 40, 34, 10); ctx.fill(); ctx.stroke();
        // Backpack
        ctx.fillStyle = '#EF4444';
        ctx.strokeStyle = '#7F1D1D';
        roundRect(ctx, -18, -52, 36, 28, 9); ctx.fill(); ctx.stroke();
        // Head low
        ctx.fillStyle = '#1E1B18';
        ctx.beginPath(); ctx.arc(0, -68, 16, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.translate(0, -bob);
        // Left & Right Legs with swinging sneakers!
        ctx.fillStyle = outfit.pants;
        ctx.strokeStyle = outfit.pantsDark;
        ctx.lineWidth = 2.4;
        roundRect(ctx, -15, -42, 12, 32 + legL * 0.45, 5); ctx.fill(); ctx.stroke();
        roundRect(ctx, 3, -42, 12, 32 + legR * 0.45, 5); ctx.fill(); ctx.stroke();
        // Shoes (sole flashes backward when running!)
        ctx.fillStyle = outfit.shoe;
        roundRect(ctx, -17, -12 + legL * 0.55, 16, 10, 4); ctx.fill();
        roundRect(ctx, 2, -12 + legR * 0.55, 16, 10, 4); ctx.fill();
        ctx.fillStyle = outfit.shoeSole;
        ctx.fillRect(-15, -5 + legL * 0.55, 12, 3);
        ctx.fillRect(4, -5 + legR * 0.55, 12, 3);

        // Swinging arms
        const armL = -Math.sin(stride) * 14;
        const armR = Math.sin(stride) * 14;
        ctx.strokeStyle = outfit.shirt;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-18, -76); ctx.lineTo(-27, -54 + armL * 0.6); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(18, -76); ctx.lineTo(27, -54 + armR * 0.6); ctx.stroke();
        ctx.fillStyle = '#E0A376';
        ctx.beginPath(); ctx.arc(-27, -54 + armL * 0.6, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(27, -54 + armR * 0.6, 5.5, 0, Math.PI * 2); ctx.fill();

        // Torso
        ctx.fillStyle = outfit.shirt;
        ctx.strokeStyle = '#1E293B';
        ctx.lineWidth = 2.4;
        roundRect(ctx, -19, -82, 38, 44, 10); ctx.fill(); ctx.stroke();

        // Detailed Cartoon Backpack (bouncing slightly!)
        const bagBounce = Math.sin(stride * 2) * 2.2;
        ctx.fillStyle = '#EF4444';
        ctx.strokeStyle = '#7F1D1D';
        ctx.lineWidth = 2.4;
        roundRect(ctx, -16, -78 + bagBounce, 32, 36, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#B91C1C';
        roundRect(ctx, -12, -59 + bagBounce, 24, 13, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(-5, -62 + bagBounce, 10, 4);

        // Head & swaying hair
        ctx.fillStyle = '#E0A376';
        ctx.fillRect(-5, -90, 10, 10);
        ctx.fillStyle = '#1E1B18';
        ctx.strokeStyle = '#0F172A';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(0, -101, 16.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Ears peeking
        ctx.fillStyle = '#E0A376';
        ctx.beginPath(); ctx.arc(-16, -99, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(16, -99, 4, 0, Math.PI * 2); ctx.fill();
        // Gloss on hair
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.beginPath(); ctx.ellipse(-4, -109, 7, 3, -0.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Active Shield Bubble!
    if (hasShield) {
      ctx.save();
      const pulse = 1 + Math.sin(t * 7) * 0.05;
      const rad = (transport === 'bus' ? 76 : transport === 'auto' ? 66 : 64) * pulse;
      const cy = transport === 'bus' ? -58 : transport === 'auto' ? -44 : -58;
      const sGrad = ctx.createRadialGradient(0, cy, rad * 0.3, 0, cy, rad);
      sGrad.addColorStop(0, 'rgba(56,189,248,0.06)');
      sGrad.addColorStop(0.75, 'rgba(56,189,248,0.22)');
      sGrad.addColorStop(1, 'rgba(14,165,233,0.72)');
      ctx.fillStyle = sGrad;
      ctx.strokeStyle = 'rgba(186,230,253,0.92)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, cy, rad, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  // College Security Guard (Scene 6)
  function drawSecurityGuard(ctx, x, y, scale, t, mood = 'happy') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(15,23,42,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 4, 28, 8, 0, 0, Math.PI * 2); ctx.fill();

    // Khaki uniform trousers
    ctx.fillStyle = '#A16207'; ctx.strokeStyle = '#422006'; ctx.lineWidth = 2.4;
    roundRect(ctx, -16, -44, 14, 42, 5); ctx.fill(); ctx.stroke();
    roundRect(ctx, 2, -44, 14, 42, 5); ctx.fill(); ctx.stroke();
    // Boots
    ctx.fillStyle = '#1E293B';
    roundRect(ctx, -20, -6, 18, 9, 3); ctx.fill();
    roundRect(ctx, 2, -6, 18, 9, 3); ctx.fill();

    // Khaki shirt
    ctx.fillStyle = '#CA8A04';
    roundRect(ctx, -22, -96, 44, 54, 11); ctx.fill(); ctx.stroke();
    // Belt
    ctx.fillStyle = '#451A03';
    ctx.fillRect(-22, -52, 44, 8);
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(-6, -52, 12, 8);

    // Waving or wagging finger arm
    ctx.strokeStyle = '#CA8A04'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, -88); ctx.lineTo(-32, -56); ctx.stroke();
    const wave = mood === 'happy' ? Math.sin(t * 7) * 14 : Math.sin(t * 14) * 8;
    ctx.beginPath(); ctx.moveTo(22, -88); ctx.lineTo(38 + wave * 0.4, mood === 'happy' ? -120 + wave * 0.3 : -106); ctx.stroke();
    ctx.fillStyle = '#C68652';
    ctx.beginPath(); ctx.arc(38 + wave * 0.4, mood === 'happy' ? -120 + wave * 0.3 : -106, 7, 0, Math.PI * 2); ctx.fill();

    // Head + Guard Cap
    ctx.fillStyle = '#C68652'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, -118, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Mustache
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath(); ctx.ellipse(-5, -108, 6, 3, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(5, -108, 6, 3, 0.2, 0, Math.PI * 2); ctx.fill();
    // Cap
    ctx.fillStyle = '#1E3A8A'; ctx.strokeStyle = '#0F172A';
    roundRect(ctx, -23, -142, 46, 16, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(-25, -129, 50, 5);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath(); ctx.arc(0, -135, 4, 0, Math.PI * 2); ctx.fill();

    // Eyes
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath(); ctx.arc(-7, -116, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(7, -116, 2.5, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  // NPC Pedestrian / Background student
  function drawPedestrian(ctx, x, y, scale, t, options = {}) {
    const { shirt = '#EC4899', pants = '#334155', walking = true, seed = 0 } = options;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(15,23,42,0.22)';
    ctx.beginPath(); ctx.ellipse(0, 2, 18, 6, 0, 0, Math.PI * 2); ctx.fill();

    const step = walking ? Math.sin(t * 7 + seed) * 6 : 0;
    // Legs
    ctx.fillStyle = pants;
    roundRect(ctx, -11, -34, 9, 34 + step * 0.4, 4); ctx.fill();
    roundRect(ctx, 2, -34, 9, 34 - step * 0.4, 4); ctx.fill();
    // Torso
    ctx.fillStyle = shirt; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2;
    roundRect(ctx, -15, -70, 30, 38, 9); ctx.fill(); ctx.stroke();
    // Arms
    ctx.strokeStyle = shirt; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-15, -62); ctx.lineTo(-22, -40 - step); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15, -62); ctx.lineTo(22, -40 + step); ctx.stroke();
    // Head
    ctx.fillStyle = '#D99B6C'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, -86, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath(); ctx.arc(0, -90, 14, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();

    ctx.restore();
  }

  // Side-profile walking / standing student (used for walking between rooms, boarding, school & classroom)
  function drawSideStudent(ctx, x, y, scale, t, options = {}) {
    const {
      isDressed = false,
      facing = 1,       // 1 = right, -1 = left
      walking = true,
      seated = false,
      action = 'idle',  // 'idle', 'brush', 'eat', 'sit', 'cheer', 'sad'
      holdingBag = true
    } = options;
    const outfit = getOutfit(isDressed);

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * facing, scale);

    // Shadow
    if (!seated) {
      ctx.fillStyle = 'rgba(15,23,42,0.22)';
      ctx.beginPath(); ctx.ellipse(0, 4, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
    }

    const stride = walking && !seated ? Math.sin(t * 9.5) : 0;
    const bob = walking && !seated ? Math.abs(Math.sin(t * 9.5)) * 4 : Math.sin(t * 2.6) * 1.4;

    if (seated) {
      // Seated thighs & knees forward
      ctx.fillStyle = outfit.pants;
      ctx.strokeStyle = outfit.pantsDark;
      ctx.lineWidth = 2.4;
      roundRect(ctx, -10, -40, 38, 15, 6); ctx.fill(); ctx.stroke();
      // Lower legs down
      roundRect(ctx, 16, -34, 14, 34, 6); ctx.fill(); ctx.stroke();
      // Shoes
      ctx.fillStyle = outfit.shoe;
      ctx.strokeStyle = '#1E293B';
      roundRect(ctx, 14, -6, 22, 10, 4); ctx.fill(); ctx.stroke();
    } else {
      // Walking legs
      ctx.fillStyle = outfit.pants;
      ctx.strokeStyle = outfit.pantsDark;
      ctx.lineWidth = 2.4;
      ctx.save();
      ctx.translate(0, -44);
      ctx.rotate(stride * 0.42);
      roundRect(ctx, -7, 0, 14, 42, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = outfit.shoe;
      ctx.strokeStyle = '#1E293B';
      roundRect(ctx, -7, 36, 21, 10, 4); ctx.fill(); ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(0, -44);
      ctx.rotate(-stride * 0.42);
      roundRect(ctx, -7, 0, 14, 42, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = outfit.shoe;
      ctx.strokeStyle = '#1E293B';
      roundRect(ctx, -7, 36, 21, 10, 4); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    const torsoY = seated ? -86 : -94 - bob;

    // Backpack on back
    if (holdingBag && isDressed) {
      ctx.fillStyle = '#DC2626';
      ctx.strokeStyle = '#7F1D1D';
      ctx.lineWidth = 2.2;
      roundRect(ctx, -28, torsoY + 6, 18, 38, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#991B1B';
      roundRect(ctx, -31, torsoY + 22, 10, 16, 4); ctx.fill(); ctx.stroke();
    }

    // Torso
    ctx.fillStyle = outfit.shirt;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.5;
    roundRect(ctx, -15, torsoY, 30, 50, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = outfit.stripe;
    ctx.fillRect(-14, torsoY + 26, 28, 5);

    // Arm (animated by action)
    ctx.save();
    ctx.translate(4, torsoY + 12);
    let armRot = -stride * 0.45;
    if (action === 'brush') armRot = -1.25 + Math.sin(t * 24) * 0.16;
    else if (action === 'eat') armRot = -1.05 + Math.sin(t * 8) * 0.25;
    else if (action === 'cheer') armRot = -2.4;
    ctx.rotate(armRot);
    ctx.fillStyle = outfit.shirt;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.2;
    roundRect(ctx, -6, 0, 12, 30, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E0A376';
    ctx.beginPath(); ctx.arc(0, 32, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    if (action === 'brush') {
      // Toothbrush extending toward mouth
      ctx.fillStyle = '#0EA5E9';
      roundRect(ctx, -2, 26, 26, 5, 2.5); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(16, 21, 8, 6);
    } else if (action === 'eat') {
      // Fork / toast bite
      ctx.fillStyle = '#FEF08A';
      ctx.strokeStyle = '#B45309';
      roundRect(ctx, -4, 24, 14, 12, 3); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Head
    ctx.save();
    ctx.translate(2, torsoY - 22 + (action === 'sad' ? 4 : 0));
    if (action === 'sad') ctx.rotate(0.18);
    ctx.fillStyle = '#E0A376';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2.3;
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Nose profile bump
    ctx.fillStyle = '#E0A376';
    ctx.beginPath(); ctx.arc(19, 2, 4, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.stroke();
    // Hair
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath();
    ctx.arc(-2, -5, 20.5, Math.PI * 0.65, Math.PI * 2.02);
    ctx.lineTo(14, -12);
    ctx.quadraticCurveTo(0, -10, -12, 2);
    ctx.closePath();
    ctx.fill();
    // Eye
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath(); ctx.arc(10, -1, 2.8, 0, Math.PI * 2); ctx.fill();
    // Smile / foam
    if (action === 'brush') {
      ctx.fillStyle = '#F0FDFA';
      ctx.strokeStyle = '#5EEAD4';
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(16, 8, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(12, 11, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (action === 'eat') {
      ctx.fillStyle = '#9A3412';
      ctx.beginPath(); ctx.ellipse(14, 9, 4, 2 + Math.abs(Math.sin(t * 10)) * 2.5, 0, 0, Math.PI * 2); ctx.fill();
    } else if (action === 'sad') {
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(12, 13, 5, Math.PI * 1.1, Math.PI * 1.8); ctx.stroke();
    } else {
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(11, 7, 5, 0.2, Math.PI * 0.85); ctx.stroke();
    }
    ctx.restore();

    ctx.restore();
  }

  // Professional Driver character (for Bus & Auto-Rickshaw)
  function drawDriver(ctx, x, y, scale, t, options = {}) {
    const { uniform = 'bus', steeringAngle = 0 } = options;
    const shirtCol = uniform === 'auto' ? '#D97706' : '#0284C7';
    const shirtDark = uniform === 'auto' ? '#92400E' : '#0369A1';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Torso seated
    ctx.fillStyle = shirtCol;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.4;
    roundRect(ctx, -18, -56, 36, 52, 10); ctx.fill(); ctx.stroke();
    // Pocket & badge
    ctx.fillStyle = shirtDark;
    ctx.fillRect(2, -38, 12, 10);
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(4, -44, 10, 4);

    // Reaching driving arm
    ctx.strokeStyle = shirtCol; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(10, -44);
    ctx.lineTo(34, -36 + Math.sin(steeringAngle) * 5);
    ctx.stroke();
    ctx.fillStyle = '#C68652';
    ctx.beginPath(); ctx.arc(34, -36 + Math.sin(steeringAngle) * 5, 6.5, 0, Math.PI * 2); ctx.fill();

    // Head
    ctx.fillStyle = '#C68652';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(2, -76, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Mustache
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath(); ctx.ellipse(13, -67, 6, 2.8, 0.1, 0, Math.PI * 2); ctx.fill();
    // Eye
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath(); ctx.arc(11, -78, 2.6, 0, Math.PI * 2); ctx.fill();

    // Hair or Bus Driver Cap
    if (uniform === 'bus') {
      ctx.fillStyle = '#1E3A8A';
      roundRect(ctx, -18, -98, 38, 14, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.fillRect(-4, -86, 28, 5);
    } else {
      ctx.fillStyle = '#1E1B18';
      ctx.beginPath(); ctx.arc(0, -81, 19.5, Math.PI * 0.72, Math.PI * 2.02); ctx.fill();
    }

    ctx.restore();
  }

  // Classroom Teacher (Scene 6)
  function drawTeacher(ctx, x, y, scale, t, mood = 'normal') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.fillStyle = 'rgba(15,23,42,0.2)';
    ctx.beginPath(); ctx.ellipse(0, 4, 24, 7, 0, 0, Math.PI * 2); ctx.fill();

    // Dress/trousers
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2.2;
    roundRect(ctx, -14, -44, 12, 42, 5); ctx.fill(); ctx.stroke();
    roundRect(ctx, 2, -44, 12, 42, 5); ctx.fill(); ctx.stroke();

    // Blazer / kurta shirt
    ctx.fillStyle = '#7C3AED';
    roundRect(ctx, -20, -96, 40, 56, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.moveTo(-8, -96); ctx.lineTo(0, -78); ctx.lineTo(8, -96); ctx.closePath(); ctx.fill();

    // Arm holding attendance register
    ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-20, -84); ctx.lineTo(-28, -56); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, -84); ctx.lineTo(30, -64 + Math.sin(t * 4) * 3); ctx.stroke();
    // Register book
    ctx.fillStyle = '#B91C1C'; ctx.strokeStyle = '#7F1D1D'; ctx.lineWidth = 2;
    roundRect(ctx, -40, -68, 22, 26, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-36, -64, 14, 16);

    // Head + glasses
    ctx.fillStyle = '#D99B6C'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, -118, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath(); ctx.arc(0, -124, 21, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();
    // Glasses
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2;
    ctx.strokeRect(-13, -121, 10, 7);
    ctx.strokeRect(3, -121, 10, 7);
    ctx.beginPath(); ctx.moveTo(-3, -118); ctx.lineTo(3, -118); ctx.stroke();
    ctx.fillStyle = '#1E1B18';
    ctx.beginPath(); ctx.arc(-8, -117, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -117, 2, 0, Math.PI * 2); ctx.fill();
    // Mouth
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2;
    if (mood === 'strict') {
      ctx.beginPath(); ctx.moveTo(-6, -106); ctx.lineTo(6, -106); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(0, -109, 6, 0.2, Math.PI - 0.2); ctx.stroke();
    }

    ctx.restore();
  }

  return {
    drawSleepingStudent,
    drawFrontStudent,
    drawSideStudent,
    drawDriver,
    drawTeacher,
    drawRunnerPlayer,
    drawSecurityGuard,
    drawPedestrian,
    getOutfit
  };
})();
