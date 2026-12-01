/**
 * Interactive Ambient Magnetic Dot-Matrix Canvas
 * GPU-friendly, DPR-aware, respects prefers-reduced-motion and visibility state.
 */
(function () {
  function initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots = [];
    let rafId = null;

    const spacing = 42;
    const influenceRadius = 155;
    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };

    function buildGrid() {
      dots = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = ((width - (cols - 1) * spacing) / 2);
      const offsetY = ((height - (rows - 1) * spacing) / 2);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * spacing;
          const y = offsetY + row * spacing;
          dots.push({ bx: x, by: y, x, y });
        }
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      drawFrame();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.16;
        pointer.y += (pointer.targetY - pointer.y) * 0.16;
      }

      const activeNodes = [];

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let alpha = 0.11;
        let radius = 1;
        let isNear = false;

        if (!reducedMotion && !isCoarsePointer && pointer.active) {
          const dx = pointer.x - dot.bx;
          const dy = pointer.y - dot.by;
          const distSq = dx * dx + dy * dy;

          if (distSq < influenceRadius * influenceRadius) {
            const dist = Math.sqrt(distSq);
            const force = 1 - dist / influenceRadius;
            const pull = force * force * 8.5;

            dot.x = dot.bx + (dx / (dist || 1)) * pull;
            dot.y = dot.by + (dy / (dist || 1)) * pull;
            alpha = 0.14 + force * 0.56;
            radius = 1 + force * 1.15;
            isNear = true;

            if (force > 0.42) {
              activeNodes.push({ x: dot.x, y: dot.y, force });
            }
          } else {
            dot.x += (dot.bx - dot.x) * 0.15;
            dot.y += (dot.by - dot.y) * 0.15;
          }
        } else {
          dot.x = dot.bx;
          dot.y = dot.by;
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isNear
          ? 'rgba(56, 189, 248, ' + alpha.toFixed(3) + ')'
          : 'rgba(148, 163, 184, ' + alpha.toFixed(3) + ')';
        ctx.fill();
      }

      // Subtle geometric connections among closest illuminated nodes
      if (activeNodes.length > 1) {
        for (let i = 0; i < activeNodes.length; i++) {
          for (let j = i + 1; j < activeNodes.length; j++) {
            const a = activeNodes[i];
            const b = activeNodes[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < spacing * 1.6) {
              const lineAlpha = Math.min(a.force, b.force) * 0.18;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = 'rgba(56, 189, 248, ' + lineAlpha.toFixed(3) + ')';
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }
    }

    function loop() {
      if (!document.hidden) {
        drawFrame();
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (reducedMotion || isCoarsePointer) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    window.addEventListener('resize', resize, { passive: true });

    if (!reducedMotion && !isCoarsePointer) {
      window.addEventListener('pointermove', (e) => {
        pointer.targetX = e.clientX;
        pointer.targetY = e.clientY;
        if (!pointer.active) {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.active = true;
        }
      }, { passive: true });

      window.addEventListener('pointerleave', () => {
        pointer.active = false;
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else start();
      });
    }

    resize();
    start();
  }

  window.PortfolioCanvas = { init: initAmbientCanvas };
})();
