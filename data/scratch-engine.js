/* ============================================================
   NO BRAINCELLS — Phase 3.2: Accurate scratch-area detection
   The canvas uses a fixed 800x1000 coordinate space (4:5).
   Revealed area is measured from unique transparent pixels, not
   pointer movement or repeated passes over an existing scratch.
   ============================================================ */
(function (global) {
  'use strict';

  const WIDTH = 800;
  const HEIGHT = 1000;
  const BRUSH_RADIUS = 7;
  const ALPHA_THRESHOLD = 128;
  const SAMPLE_STEP = 2;

  function create(canvas, options = {}) {
    if (!(canvas instanceof HTMLCanvasElement)) {
      throw new TypeError('ScratchEngine.create requires a canvas element.');
    }

    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('A 2D canvas context is not available.');

    let drawing = false;
    let lastPoint = null;
    let revealedPixels = 0;
    let totalSampledPixels = 0;
    let isComplete = false;
    let onProgress = typeof options.onProgress === 'function' ? options.onProgress : () => {};

    function paintCover() {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.fillStyle = '#e9e4cf';
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      // Doodle-like cover pattern; it contains no clues about the answer.
      ctx.save();
      ctx.strokeStyle = '#242424';
      ctx.lineWidth = 5;
      ctx.globalAlpha = 0.82;
      for (let y = 35; y < HEIGHT; y += 82) {
        ctx.beginPath();
        ctx.moveTo(18, y + Math.sin(y) * 7);
        ctx.bezierCurveTo(190, y - 18, 430, y + 22, 782, y - 4);
        ctx.stroke();
      }
      ctx.font = '900 42px system-ui, sans-serif';
      ctx.fillStyle = '#242424';
      ctx.textAlign = 'center';
      ctx.fillText('SCRATCH ME', WIDTH / 2, HEIGHT / 2);
      ctx.restore();
      ctx.globalCompositeOperation = 'destination-out';
    }

    function getPoint(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (event.clientX - rect.left) * (WIDTH / rect.width),
        y: (event.clientY - rect.top) * (HEIGHT / rect.height)
      };
    }

    function eraseSegment(from, to) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = BRUSH_RADIUS * 2;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(to.x, to.y, BRUSH_RADIUS, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Count each sampled pixel only once, based on its current alpha.
    function measureUniqueReveal() {
      const pixels = ctx.getImageData(0, 0, WIDTH, HEIGHT).data;
      let transparentSamples = 0;
      let sampled = 0;
      for (let y = 0; y < HEIGHT; y += SAMPLE_STEP) {
        for (let x = 0; x < WIDTH; x += SAMPLE_STEP) {
          const alphaIndex = ((y * WIDTH) + x) * 4 + 3;
          if (pixels[alphaIndex] < ALPHA_THRESHOLD) transparentSamples++;
          sampled++;
        }
      }
      revealedPixels = transparentSamples;
      totalSampledPixels = sampled;
      const percent = totalSampledPixels ? (revealedPixels / totalSampledPixels) * 100 : 0;
      onProgress({ revealedPercent: Math.min(100, percent), revealedSamples: revealedPixels,
        totalSamples: totalSampledPixels });
      return percent;
    }

    function pointerDown(event) {
      if (isComplete || (event.pointerType === 'mouse' && event.button !== 0)) return;
      event.preventDefault();
      drawing = true;
      lastPoint = getPoint(event);
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
      eraseSegment(lastPoint, lastPoint);
      measureUniqueReveal();
    }

    function pointerMove(event) {
      if (!drawing || isComplete) return;
      event.preventDefault();
      const point = getPoint(event);
      eraseSegment(lastPoint, point);
      lastPoint = point;
      measureUniqueReveal();
    }

    function pointerUp(event) {
      if (!drawing) return;
      drawing = false;
      lastPoint = null;
      if (canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
      measureUniqueReveal();
    }

    function reset() {
      drawing = false;
      lastPoint = null;
      isComplete = false;
      revealedPixels = 0;
      totalSampledPixels = 0;
      paintCover();
      measureUniqueReveal();
    }

    function revealAll() {
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      isComplete = true;
      measureUniqueReveal();
    }

    canvas.addEventListener('pointerdown', pointerDown);
    canvas.addEventListener('pointermove', pointerMove);
    canvas.addEventListener('pointerup', pointerUp);
    canvas.addEventListener('pointercancel', pointerUp);
    canvas.addEventListener('lostpointercapture', pointerUp);
    paintCover();
    measureUniqueReveal();

    return {
      reset,
      revealAll,
      getRevealedPercent: () => totalSampledPixels ? (revealedPixels / totalSampledPixels) * 100 : 0,
      getBrushRadius: () => BRUSH_RADIUS,
      getDimensions: () => ({ width: WIDTH, height: HEIGHT }),
      destroy() {
        canvas.removeEventListener('pointerdown', pointerDown);
        canvas.removeEventListener('pointermove', pointerMove);
        canvas.removeEventListener('pointerup', pointerUp);
        canvas.removeEventListener('pointercancel', pointerUp);
        canvas.removeEventListener('lostpointercapture', pointerUp);
      }
    };
  }

  global.NO_BRAINCELLS_SCRATCH = Object.freeze({ create, width: WIDTH, height: HEIGHT,
    brushRadius: BRUSH_RADIUS });
})(window);
