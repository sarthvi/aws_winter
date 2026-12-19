import { useEffect, useRef } from 'react';

/**
 * Ultra-subtle, organic winter flurries with gentle depth-of-field.
 * Respects `prefers-reduced-motion` and pauses when the tab is hidden.
 */
export default function SnowfallCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationId = null;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let flakes = [];
    let lastTime = 0;
    let elapsed = 0;

    const createFlake = (scatterY = false) => {
      // Depth tier: 0 = far, 1 = mid, 2 = near
      const depthRand = Math.random();
      let radius;
      let opacity;
      let speedY;
      let driftAmp;
      let soft;

      if (depthRand < 0.56) {
        // Distant crisp specks
        radius = 0.9 + Math.random() * 0.7;
        opacity = 0.15 + Math.random() * 0.14;
        speedY = 11 + Math.random() * 9;
        driftAmp = 0.22 + Math.random() * 0.24;
        soft = false;
      } else if (depthRand < 0.87) {
        // Mid-ground quiet flakes
        radius = 1.6 + Math.random() * 0.9;
        opacity = 0.24 + Math.random() * 0.18;
        speedY = 18 + Math.random() * 12;
        driftAmp = 0.35 + Math.random() * 0.35;
        soft = true;
      } else {
        // Soft foreground bokeh flakes
        radius = 2.5 + Math.random() * 1.0;
        opacity = 0.34 + Math.random() * 0.21;
        speedY = 26 + Math.random() * 14;
        driftAmp = 0.52 + Math.random() * 0.42;
        soft = true;
      }

      // Hint of cool indigo-silver tint on select distant flakes for metallic harmony
      const tinted = Math.random() > 0.78;
      const rgb = tinted ? '235, 240, 255' : '255, 255, 255';

      return {
        x: Math.random() * width,
        y: scatterY ? Math.random() * height : -radius * 3 - Math.random() * 40,
        radius,
        opacity,
        speedY,
        driftAmp,
        driftFreq: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        soft,
        rgb,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Restrained density scaled to viewport so flurries stay calm and airy
      const targetCount = Math.max(28, Math.min(72, Math.round((width * height) / 23500)));
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () => createFlake(true));
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(createFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    };

    const draw = (timestamp) => {
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
      lastTime = timestamp;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      // Very gentle breathing winter breeze across the whole field
      const globalWind = Math.sin(elapsed * 0.14) * 6 + Math.sin(elapsed * 0.06) * 4;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        const sway = Math.sin(elapsed * f.driftFreq + f.phase) * f.driftAmp * 16;
        f.x += (globalWind * (f.radius / 3) + sway) * dt;

        // Wrap softly around screen edges
        if (f.y > height + f.radius * 3) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x < -12) f.x = width + 10;
        if (f.x > width + 12) f.x = -10;

        if (f.soft) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.35);
          grad.addColorStop(0, `rgba(${f.rgb}, ${f.opacity})`);
          grad.addColorStop(0.55, `rgba(${f.rgb}, ${f.opacity * 0.62})`);
          grad.addColorStop(1, `rgba(${f.rgb}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius * 1.35, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${f.rgb}, ${f.opacity})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (animationId !== null || document.hidden || motionQuery.matches) return;
      lastTime = 0;
      animationId = window.requestAnimationFrame(draw);
    };

    const stop = () => {
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const handleMotionChange = (e) => {
      if (e.matches) {
        stop();
        ctx.clearRect(0, 0, width, height);
      } else {
        resize();
        start();
      }
    };

    resize();
    start();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[2] pointer-events-none"
    />
  );
}
