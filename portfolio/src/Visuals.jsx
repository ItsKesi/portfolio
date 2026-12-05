import { useCallback, useEffect, useId, useRef, useState } from "react";

function useCanvas(draw, animated) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    let frame = 0;
    let previous = 0;
    let visible = false;

    function paint(time) {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(context, width, height, time / 1000);
    }

    function animate(time) {
      if (time - previous >= 48) {
        previous = time;
        paint(time);
      }
      frame = requestAnimationFrame(animate);
    }

    function update() {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      if (animated) {
        frame = requestAnimationFrame(animate);
      } else {
        paint(performance.now());
      }
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(update);
    intersection.observe(canvas);
    resize.observe(canvas);
    document.addEventListener("visibilitychange", update);

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [draw, animated]);
  return ref;
}

export function AsciiSculpture({ motion, mode }) {
  const sample = useRef(null);
  const pointer = useRef(null);
  const [image, setImage] = useState(null);
  useEffect(() => {
    const source = new Image();
    source.onload = () => setImage(source);
    source.src = `${import.meta.env.BASE_URL}assets/sculpture.webp`;
    return () => {
      source.onload = null;
    };
  }, []);
  const draw = useCallback(
    (ctx, width, height, time) => {
      ctx.clearRect(0, 0, width, height);
      if (!image) return;
      const cell = width < 400 ? 5 : 6;
      const cols = Math.ceil(width / cell),
        rows = Math.ceil(height / cell);
      // Resample the source only when the character grid changes size.
      if (sample.current?.cols !== cols || sample.current?.rows !== rows) {
        const surface = document.createElement("canvas");
        surface.width = cols;
        surface.height = rows;
        const sampleCtx = surface.getContext("2d", {
          willReadFrequently: true,
        });
        sampleCtx.fillStyle = "#000";
        sampleCtx.fillRect(0, 0, cols, rows);
        const scale = Math.min(cols / image.width, rows / image.height) * 1.18;
        const imageWidth = image.width * scale;
        const imageHeight = image.height * scale;
        sampleCtx.drawImage(
          image,
          (cols - imageWidth) / 2,
          (rows - imageHeight) / 2,
          imageWidth,
          imageHeight,
        );
        sample.current = {
          cols,
          rows,
          pixels: sampleCtx.getImageData(0, 0, cols, rows).data,
        };
      }
      const { pixels } = sample.current;
      const characters = " .:;+=xX$&@";
      const t = motion ? time : 0;
      const cursor = motion ? pointer.current : null;
      ctx.font = `${cell + 1}px monospace`;
      ctx.textAlign = "center";
      for (let y = 0; y < rows; y++) {
        const wave = motion ? Math.sin(y * 0.09 + t * 0.5) * 1.7 : 0;
        const tear = motion && Math.sin(t * 0.31 + y * 0.008) > 0.996 ? 10 : 0;
        for (let x = 0; x < cols; x++) {
          const index = (y * cols + x) * 4;
          const luminance =
            (pixels[index] + pixels[index + 1] + pixels[index + 2]) / 765;
          if (luminance < 0.035) continue;
          const px = x * cell,
            py = y * cell;
          const energy = cursor
            ? Math.max(0, 1 - Math.hypot(px - cursor.x, py - cursor.y) / 100)
            : 0;
          ctx.fillStyle =
            energy > 0.2
              ? `rgba(255,110,62,${Math.min(1, luminance + 0.4)})`
              : `rgba(229,227,215,${Math.min(0.95, luminance * 1.25 + 0.08)})`;
          if (mode === "dots") {
            ctx.beginPath();
            ctx.arc(
              px + wave + tear,
              py,
              Math.max(0.4, luminance * 2.2),
              0,
              Math.PI * 2,
            );
            ctx.fill();
          } else {
            const shift = energy * Math.sin(t * 3 + y) * 8;
            const symbol =
              characters[
                Math.min(
                  characters.length - 1,
                  Math.floor(luminance * characters.length),
                )
              ];
            ctx.fillText(symbol, px + wave + tear + shift, py);
          }
        }
      }
    },
    [image, motion, mode],
  );
  const ref = useCanvas(draw, motion);
  return (
    <canvas
      ref={ref}
      className="sculpture-canvas"
      aria-label={
        mode === "dots"
          ? "Marble sculpture drawn with dots"
          : "Marble sculpture drawn with text"
      }
      role="img"
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        pointer.current = { x: e.clientX - box.left, y: e.clientY - box.top };
      }}
      onPointerLeave={() => {
        pointer.current = null;
      }}
    />
  );
}

export function GravityField({ motion, intensity }) {
  const pointer = useRef({ x: 0, y: 0 });
  const draw = useCallback(
    (ctx, width, height, time) => {
      const t = motion ? time * 0.17 : 0.5;
      ctx.clearRect(0, 0, width, height);
      const cursor = motion ? pointer.current : { x: 0, y: 0 };
      const centerX = width * 0.5 + cursor.x * 12;
      const centerY = height * 0.5 + cursor.y * 10;
      const scale = Math.min(width, height) * 0.34;
      const cosRotation = Math.cos(-0.36);
      const sinRotation = Math.sin(-0.36);
      const characters = "01:;x+*/";
      ctx.font = "10px monospace";
      for (let ring = 0; ring < 26; ring++) {
        const radius = 50 + ring * 7;
        for (let dot = 0; dot < 74; dot++) {
          const angle =
            (dot / 74) * Math.PI * 2 + t / (ring * 0.03 + 1) + ring * 0.055;
          const twist =
            intensity * 0.004 * Math.sin(angle * 2 + ring * 0.14 + t);
          const x = Math.cos(angle + twist) * radius;
          const y = Math.sin(angle) * radius * 0.32;
          const px =
            centerX + ((x * cosRotation - y * sinRotation) * scale) / 175;
          const py =
            centerY + ((x * sinRotation + y * cosRotation) * scale) / 175;
          const alpha = Math.max(
            0.08,
            (1 - ring / 32) * (0.35 + Math.sin(angle) * 0.3),
          );
          ctx.fillStyle =
            dot % 7 === 0
              ? `rgba(255,105,57,${alpha + 0.15})`
              : `rgba(217,217,203,${alpha})`;
          ctx.fillText(characters[dot % characters.length], px, py);
        }
      }
      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        8,
        centerX,
        centerY,
        scale * 0.44,
      );
      glow.addColorStop(0, "#0b0b0a");
      glow.addColorStop(0.6, "#0b0b0a");
      glow.addColorStop(0.78, "rgba(255,105,57,.22)");
      glow.addColorStop(1, "rgba(255,105,57,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(centerX, centerY, scale * 0.44, 0, Math.PI * 2);
      ctx.fill();
    },
    [motion, intensity],
  );
  const ref = useCanvas(draw, motion);
  return (
    <canvas
      ref={ref}
      className="gravity-canvas"
      role="img"
      aria-label="Black hole drawn with text"
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (e.clientX - box.left) / box.width - 0.5,
          y: (e.clientY - box.top) / box.height - 0.5,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    />
  );
}

export function ProjectArt({ type }) {
  const mountainGradient = useId();
  if (type === "backdrop")
    return (
      <div className="project-art mountain-art" aria-hidden="true">
        <div className="art-grid" />
        <svg viewBox="0 0 600 340">
          <defs>
            <linearGradient id={mountainGradient} x2="0" y2="1">
              <stop stopColor="#b4b3a3" />
              <stop offset="1" stopColor="#292e2c" />
            </linearGradient>
          </defs>
          <path
            d="M0 340 180 140 254 212 360 49 600 340"
            fill={`url(#${mountainGradient})`}
          />
          <path d="m360 49-91 140 77-48 26 35 23-45 35 24z" fill="#e1dfcf" />
          <path d="m180 140-77 125 80-65 31 26 18-26z" fill="#c3c5b6" />
          <path d="M0 340 185 233 244 281 387 164 600 340" fill="#1b2422" />
        </svg>
        <div className="person-outline">
          <i />
          <b />
        </div>
        <span className="art-tag">New background</span>
        <div className="scan-line" />
      </div>
    );
  if (type === "gesture")
    return (
      <div className="project-art gesture-art" aria-hidden="true">
        <div className="art-grid" />
        <svg viewBox="0 0 600 340">
          <g fill="none" stroke="#d0d0b9" strokeWidth="1.5">
            <path d="m240 290-26-65-45-47 8-23 23 4 33 29-21-107 18-11 14 14 22 94-4-132 21-4 9 14 11 117 14-105 21 1 8 13-10 111 27-65 21 7 3 17-41 100-20 52z" />
            <path d="m240 290 3-74 23-38 37-5 34 12 27 10M243 216l-10-28m33-10-22-94m59 89-11-117m45 129 3-93m24 103 24-43M240 290l63-117m-63 117 97-105" />
          </g>
          <g fill="#ff6939">
            {[
              [240, 290],
              [243, 216],
              [233, 188],
              [200, 159],
              [177, 155],
              [266, 178],
              [244, 84],
              [230, 70],
              [303, 173],
              [292, 56],
              [283, 42],
              [337, 185],
              [340, 92],
              [332, 77],
              [364, 195],
              [388, 152],
              [367, 145],
            ].map(([x, y]) => (
              <circle key={`${x}:${y}`} cx={x} cy={y} r="3.7" />
            ))}
          </g>
          <path
            d="M145 80V50h30m250 0h30v30m0 180v30h-30m-250 0h-30v-30"
            stroke="#66685f"
            fill="none"
          />
        </svg>
        <span className="art-tag">Hand tracking</span>
      </div>
    );
  if (type === "preview")
    return (
      <div className="project-art preview-art" aria-hidden="true">
        <div className="mini-window">
          <div className="window-bar">
            <i />
            <i />
            <i />
            <span>capture.png</span>
          </div>
          <div className="nested-capture">
            <span>
              SCREENSHOT
              <br />
              SAVED
            </span>
            <b>✓</b>
          </div>
        </div>
        <span className="art-tag">Screenshot preview</span>
        <div className="art-grid" />
      </div>
    );
  return (
    <div className="project-art folio-art" aria-hidden="true">
      <span>
        HEY,
        <br />
        <em>I’M</em>
        <br />
        KESI.
      </span>
      <div className="art-grid" />
    </div>
  );
}
