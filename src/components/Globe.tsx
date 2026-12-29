import { useEffect, useRef } from "react";

// A turning 3D version of the network globe in the logo.
const N = 150;
const points = Array.from({ length: N }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996;
  return [r * Math.cos(a), y, r * Math.sin(a)];
});
const edges = points.flatMap((p, i) => points.flatMap((q, j) => (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.34 ? [[i, j]] : [])));

const Globe = ({ className = "" }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, x = c?.getContext("2d");
    if (!c || !x) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, turn = 0.6, tilt = -0.35, aim = tilt;
    const move = (e: PointerEvent) => { aim = -0.35 + (e.clientY / window.innerHeight - 0.5) * 0.6; };
    const draw = () => {
      const size = c.clientWidth * Math.min(window.devicePixelRatio, 2);
      if (c.width !== size) c.width = c.height = size;
      tilt += (aim - tilt) * 0.04;
      const k = size / 1000;
      const p = points.map(([px, py, pz]) => {
        const X = px * Math.cos(turn) + pz * Math.sin(turn), Z = pz * Math.cos(turn) - px * Math.sin(turn);
        const Y = py * Math.cos(tilt) - Z * Math.sin(tilt), D = py * Math.sin(tilt) + Z * Math.cos(tilt);
        const f = 2.8 / (2.8 - D);
        return [500 * k + X * 340 * k * f, 500 * k + Y * 340 * k * f, (D + 1) / 2];
      });
      x.clearRect(0, 0, size, size);
      x.lineWidth = Math.max(1, 1.4 * k);
      edges.forEach(([i, j]) => {
        x.strokeStyle = `rgba(248,206,64,${0.06 + 0.45 * ((p[i][2] + p[j][2]) / 2) ** 2})`;
        x.beginPath(); x.moveTo(p[i][0], p[i][1]); x.lineTo(p[j][0], p[j][1]); x.stroke();
      });
      p.forEach(([px, py, d], i) => {
        x.fillStyle = `rgba(248,206,64,${0.2 + 0.8 * d})`;
        x.beginPath(); x.arc(px, py, (i % 9 === 0 ? 11 : 4.5) * k * (0.5 + d), 0, 7); x.fill();
      });
      // twinkling stars
      for (let i = 0; i < 60; i++) {
        x.fillStyle = `rgba(255,255,255,${0.15 + 0.35 * Math.abs(Math.sin(turn * 8 + i))})`;
        x.beginPath(); x.arc(((i * 619) % 997) * k, ((i * 373) % 991) * k, 1.6 * k, 0, 7); x.fill();
      }
      // orbit rings with satellites
      [[440, 130, -0.45, 3], [480, 190, 0.6, -2]].forEach(([rx, ry, lean, speed], n) => {
        x.strokeStyle = n ? "rgba(21,136,240,0.45)" : "rgba(248,206,64,0.4)";
        x.beginPath(); x.ellipse(500 * k, 500 * k, rx * k, ry * k, lean, 0, 7); x.stroke();
        for (let t = 0; t < 14; t++) {
          const a = turn * speed * 2 - t * 0.035 * Math.sign(speed);
          const ex = rx * Math.cos(a), ey = ry * Math.sin(a);
          x.fillStyle = n ? `rgba(80,170,255,${1 - t / 14})` : `rgba(255,220,110,${1 - t / 14})`;
          x.beginPath(); x.arc((500 + ex * Math.cos(lean) - ey * Math.sin(lean)) * k, (500 + ex * Math.sin(lean) + ey * Math.cos(lean)) * k, (9 - t * 0.5) * k, 0, 7); x.fill();
        }
      });
      // light travelling along the network
      for (let n = 0; n < 18; n++) {
        const [i, j] = edges[(n * 23) % edges.length], t = (turn * 14 + n * 0.37) % 1;
        x.fillStyle = `rgba(255,255,255,${(p[i][2] + p[j][2]) / 2})`;
        x.beginPath(); x.arc(p[i][0] + (p[j][0] - p[i][0]) * t, p[i][1] + (p[j][1] - p[i][1]) * t, 4 * k, 0, 7); x.fill();
      }
      if (!still) { turn += 0.0018; frame = requestAnimationFrame(draw); }
    };
    draw();
    window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className={`aspect-square ${className}`} />;
};

export default Globe;
