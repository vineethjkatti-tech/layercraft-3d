import React, { useEffect, useRef, useState } from 'react';

const DEFAULT_VIEW = { rotX: -22, rotY: 32, zoom: 1 };

export default function StlViewer({ mesh, isDark }) {
  const canvasRef = useRef(null);
  const dragRef = useRef({ dragging: false, lastX: 0, lastY: 0 });
  const [viewer, setViewer] = useState(DEFAULT_VIEW);
  const [sizeVersion, setSizeVersion] = useState(0);

  useEffect(() => {
    setViewer(DEFAULT_VIEW);
    dragRef.current.dragging = false;
  }, [mesh]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => setSizeVersion((version) => version + 1));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const handleWheel = (e) => {
      e.preventDefault();
      setViewer((state) => ({
        ...state,
        zoom: Math.max(0.55, Math.min(1.8, state.zoom + (e.deltaY < 0 ? 0.1 : -0.1))),
      }));
    };

    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, []);

  useEffect(() => {
    if (!mesh || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(200, rect.width);
    const h = Math.max(180, rect.height);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const radX = (viewer.rotX * Math.PI) / 180;
    const radY = (viewer.rotY * Math.PI) / 180;
    const cosX = Math.cos(radX);
    const sinX = Math.sin(radX);
    const cosY = Math.cos(radY);
    const sinY = Math.sin(radY);
    const scale = Math.min(w, h) * 0.65 * viewer.zoom;
    const halfW = w / 2;
    const halfH = h / 2;

    const project = (v) => {
      // Rotate Y then X
      const x1 = v[0] * cosY + v[2] * sinY;
      const z1 = -v[0] * sinY + v[2] * cosY;
      const y2 = v[1] * cosX - z1 * sinX;
      const z2 = v[1] * sinX + z1 * cosX;
      const persp = 2.6 / (2.6 - z2);
      return [halfW + x1 * scale * persp, halfH - y2 * scale * persp, z2, x1, y2];
    };

    const projected = mesh.triangles.map((tri) => {
      const p1 = project(tri[0]);
      const p2 = project(tri[1]);
      const p3 = project(tri[2]);
      const avgZ = (p1[2] + p2[2] + p3[2]) / 3;

      // Compute 3D surface normal using rotated coordinates for solid two-sided shading
      const ux = p2[3] - p1[3];
      const uy = p2[4] - p1[4];
      const uz = p2[2] - p1[2];
      const vx = p3[3] - p1[3];
      const vy = p3[4] - p1[4];
      const vz = p3[2] - p1[2];
      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      const dot = Math.abs(
        (nx / nLen) * 0.38 + (ny / nLen) * 0.52 + (nz / nLen) * 0.76
      );
      const light = Math.max(0.32, Math.min(1, 0.32 + dot * 0.68));

      return { p1, p2, p3, avgZ, light };
    });

    projected.sort((a, b) => a.avgZ - b.avgZ);

    for (const f of projected) {
      const r = Math.round((isDark ? 42 : 30) + f.light * 84);
      const g = Math.round((isDark ? 96 : 90) + f.light * 124);
      const b = Math.round((isDark ? 140 : 142) + f.light * 108);
      const fill = `rgb(${r}, ${g}, ${b})`;

      ctx.beginPath();
      ctx.moveTo(f.p1[0], f.p1[1]);
      ctx.lineTo(f.p2[0], f.p2[1]);
      ctx.lineTo(f.p3[0], f.p3[1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      // Slightly thicker matching stroke seals hairline gaps between adjacent triangles
      ctx.strokeStyle = fill;
      ctx.lineWidth = 0.8;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    // Draw X, Y, Z axis gizmo labels
    const axisLabel = (vec, label, color) => {
      const p = project(vec);
      ctx.font = 'bold 11px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = color;
      ctx.fillText(label, p[0], p[1]);
    };
    axisLabel([0.62, 0, 0], 'X', '#fbbf24');
    axisLabel([0, 0.62, 0], 'Y', '#22d3ee');
    axisLabel([0, 0, 0.62], 'Z', '#34d399');
  }, [mesh, viewer.rotX, viewer.rotY, viewer.zoom, isDark, sizeVersion]);

  const handlePointerDown = (e) => {
    dragRef.current = { dragging: true, lastX: e.clientX, lastY: e.clientY };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // pointer capture is best-effort
    }
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag.dragging) return;
    const dx = e.clientX - drag.lastX;
    const dy = e.clientY - drag.lastY;
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    setViewer((state) => ({
      ...state,
      rotY: state.rotY + dx * 0.65,
      rotX: Math.max(-85, Math.min(85, state.rotX - dy * 0.65)),
    }));
  };

  const handlePointerUp = (e) => {
    dragRef.current.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // pointer capture is best-effort
    }
  };

  return (
    <div className="space-y-2">
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className={`w-full h-72 rounded-xl border touch-none cursor-grab active:cursor-grabbing ${
          isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}
      />
      <div className={`flex items-center justify-between text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        <span>Drag to rotate • Scroll to zoom</span>
        <button
          type="button"
          onClick={() => setViewer(DEFAULT_VIEW)}
          className="font-semibold hover:text-cyan-400"
        >
          Reset View
        </button>
      </div>
    </div>
  );
}
