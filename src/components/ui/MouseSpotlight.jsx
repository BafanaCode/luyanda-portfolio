import { useEffect, useRef } from 'react';

const LERP = 0.085;
const STOP_THRESHOLD = 0.2;

export default function MouseSpotlight() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)');

    if (reducedMotion.matches || coarsePointer.matches) {
      return undefined;
    }

    let currentX = window.innerWidth * 0.5;
    let currentY = window.innerHeight * 0.5;
    let targetX = currentX;
    let targetY = currentY;
    let rafId = null;
    let isVisible = false;

    const render = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * LERP;
      currentY += dy * LERP;

      el.style.setProperty('--spotlight-x', `${currentX.toFixed(1)}px`);
      el.style.setProperty('--spotlight-y', `${currentY.toFixed(1)}px`);

      if (Math.abs(dx) > STOP_THRESHOLD || Math.abs(dy) > STOP_THRESHOLD) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const scheduleFrame = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        currentX = targetX;
        currentY = targetY;
        isVisible = true;
        el.classList.add('is-active');
      }

      scheduleFrame();
    };

    const handlePointerLeave = () => {
      isVisible = false;
      el.classList.remove('is-active');
    };

    const handleMediaChange = () => {
      if (reducedMotion.matches || coarsePointer.matches) {
        isVisible = false;
        el.classList.remove('is-active');
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);
    reducedMotion.addEventListener('change', handleMediaChange);
    coarsePointer.addEventListener('change', handleMediaChange);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
      reducedMotion.removeEventListener('change', handleMediaChange);
      coarsePointer.removeEventListener('change', handleMediaChange);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return <div ref={ref} className="mouse-spotlight" aria-hidden="true" />;
}
