"use client";
import { useEffect, useRef } from "react";

/**
 * The same dust that writes the name on the home page, drifting behind the inner pages:
 * slow particles with a little parallax toward the pointer, parting around it as it moves.
 */
export function Dust({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const N = Math.round((window.innerWidth < 700 ? 500 : 1300) * density);
    const X = new Float32Array(N), Y = new Float32Array(N), VX = new Float32Array(N), VY = new Float32Array(N);
    const DX = new Float32Array(N), DY = new Float32Array(N), DVX = new Float32Array(N), DVY = new Float32Array(N);
    const MAG = new Float32Array(N), PH = new Float32Array(N), SZ = new Float32Array(N), AL = new Float32Array(N);
    let W = 0, H = 0, raf = 0, mx = -9999, my = -9999, mxs = 0, mys = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    for (let i = 0; i < N; i++) {
      X[i] = DX[i] = Math.random() * W;
      Y[i] = DY[i] = Math.random() * H;
      DVX[i] = (Math.random() - 0.5) * 0.2;
      DVY[i] = (Math.random() - 0.5) * 0.2;
      MAG[i] = 0.1 + Math.random() * 4;
      PH[i] = Math.random() * Math.PI * 2;
      SZ[i] = Math.random() < 0.2 ? 1.7 : 1.25;
      AL[i] = 0.12 + Math.random() * 0.45;
    }

    const move = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const leave = (e: PointerEvent) => {
      if (!e.relatedTarget) mx = my = -9999;
    };
    let rt: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(resize, 150);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("pointerout", leave);

    const t0 = performance.now();
    const frame = (now: number) => {
      const t = (now - t0) / 1000, rm = reduce.matches;
      if (mx > -9000) {
        mxs += (mx - W / 2 - mxs) * 0.05;
        mys += (my - H / 2 - mys) * 0.05;
      }
      g.clearRect(0, 0, W, H);
      g.fillStyle = "#fff";
      const R = 90, R2 = R * R;
      for (let i = 0; i < N; i++) {
        if (!rm) {
          DX[i] += DVX[i];
          DY[i] += DVY[i];
        }
        if (DX[i] < -10) DX[i] += W + 20; else if (DX[i] > W + 10) DX[i] -= W + 20;
        if (DY[i] < -10) DY[i] += H + 20; else if (DY[i] > H + 10) DY[i] -= H + 20;
        let ax = (DX[i] + mxs / (50 / MAG[i]) - X[i]) * 0.012, ay = (DY[i] + mys / (50 / MAG[i]) - Y[i]) * 0.012;
        const dx = X[i] - mx, dy = Y[i] - my, d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) + 0.01, f = 1 - d / R, s = f * f * 5;
          ax += (dx / d) * s - (dy / d) * s * 0.55;
          ay += (dy / d) * s + (dx / d) * s * 0.55;
        }
        VX[i] = (VX[i] + ax) * 0.9;
        VY[i] = (VY[i] + ay) * 0.9;
        X[i] += VX[i];
        Y[i] += VY[i];
        g.globalAlpha = AL[i] * (rm ? 1 : 0.8 + 0.2 * Math.sin(t * 1.6 + PH[i] * 3));
        g.fillRect(X[i], Y[i], SZ[i], SZ[i]);
      }
      g.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointerout", leave);
    };
  }, [density]);

  return <canvas ref={ref} className="dust" aria-hidden="true" />;
}
