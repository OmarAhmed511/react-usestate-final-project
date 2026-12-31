import { useEffect, useRef } from 'react';

// ثلج متساقط تفاعلي: ندف ثلج تنجرف مع حركة الماوس أو اللمس،
// وتتوقف تلقائياً عند تفعيل تقليل الحركة في الجهاز.
export default function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let flakes = [];
    let raf = 0;
    const pointer = { x: -9999, y: -9999, wind: 0 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(110, Math.round((width * height) / 16000));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 2.6,
        speed: 0.35 + Math.random() * 1.15,
        drift: Math.random() * Math.PI * 2,
        sway: 0.3 + Math.random() * 0.9,
        opacity: 0.35 + Math.random() * 0.65,
      }));
    }

    function tick(time) {
      ctx.clearRect(0, 0, width, height);
      pointer.wind *= 0.96;
      for (const flake of flakes) {
        flake.drift += 0.008;
        flake.y += flake.speed;
        flake.x += Math.sin(flake.drift) * flake.sway * 0.35 + pointer.wind * flake.r * 0.35;

        const dx = flake.x - pointer.x;
        const dy = flake.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 110 && distance > 0.01) {
          const force = (110 - distance) / 110;
          flake.x += (dx / distance) * force * 2.4;
          flake.y += (dy / distance) * force * 1.4;
        }

        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 6) flake.x = -6;
        if (flake.x < -6) flake.x = width + 6;

        const twinkle = 0.75 + 0.25 * Math.sin(time / 700 + flake.drift * 4);
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${flake.opacity * twinkle})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }

    function onPointerMove(event) {
      const x = event.touches?.[0]?.clientX ?? event.clientX;
      const y = event.touches?.[0]?.clientY ?? event.clientY;
      if (pointer.x > -999) pointer.wind = Math.max(-3, Math.min(3, (x - pointer.x) / 28));
      pointer.x = x;
      pointer.y = y;
    }

    function onVisibility() {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    }

    resize();
    raf = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
}
