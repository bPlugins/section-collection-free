import { useEffect, useRef } from "react";
import { __, sprintf } from "@wordpress/i18n";
import { safeColor } from "../../../utils/cssSafe";

/*
 * Chart Section — draws a bar, line, pie or radar chart on a canvas from the block's data.
 *
 * Rewritten (2.0.15) because the old drawing code:
 * - let bars run past the right edge (positions ignored the canvas width),
 * - capped the canvas at 700px, leaving a large empty gap beside the data panel,
 * - drew labels in "Inter", which was never loaded (visitors saw Times),
 * - used fixed colours for the line and radar charts,
 * - used one id ("chartCanvas") for every block, rendered a typo'd <dix> element,
 *   and wrote labels into the page without escaping,
 * - never disconnected its ResizeObserver.
 */

const toNum = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : 0;
};

const ChartSection = ({ attributes }) => {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const { chartData = [], options = {}, styles = {} } = attributes || {};

  const data = (Array.isArray(chartData) ? chartData : []).map((d) => ({
    label: String(d?.label ?? ""),
    value: toNum(d?.value),
    // WP.org SEC-4: only a real colour reaches the canvas and the legend swatch.
    color: safeColor(d?.color, "#2f6a8a"),
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");

    const labelColor = styles?.chart?.labelColor || "#a7b9e0";
    const valueColor = styles?.chart?.valueColor || "#d2defc";
    const gridColor = styles?.chart?.gridColor || "#303c54";
    const lineColor = safeColor(styles?.chart?.lineColor) || data[0]?.color || "#2f6a8a";

    const fontFamily = () => {
      const f = window.getComputedStyle(rootRef.current || canvas).fontFamily;
      return f || "sans-serif";
    };

    const roundRect = (x, y, w, h, r) => {
      r = Math.max(0, Math.min(r, w / 2, h / 2));
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const text = (str, x, y, color, size, weight = 600, align = "center") => {
      ctx.fillStyle = color;
      ctx.font = `${weight} ${size}px ${fontFamily()}`;
      ctx.textAlign = align;
      ctx.textBaseline = "middle";
      ctx.fillText(str, x, y);
    };

    // plot area inside the canvas: room for values on top and labels below
    const area = (w, h) => ({ left: 24, right: w - 24, top: 34, bottom: h - 40 });

    function drawGrid(w, h) {
      if (!options?.isGrid) return;
      const a = area(w, h);
      ctx.save();
      ctx.strokeStyle = gridColor;
      ctx.globalAlpha = 0.6;
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = a.bottom - ((a.bottom - a.top) * i) / 4;
        ctx.beginPath();
        ctx.moveTo(a.left, y);
        ctx.lineTo(a.right, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawBar(w, h) {
      const a = area(w, h);
      const n = data.length;
      const max = Math.max(...data.map((d) => d.value), 1);
      const slot = (a.right - a.left) / n;
      const barW = Math.min(90, slot * 0.62);
      const small = w < 480;
      data.forEach((d, i) => {
        const cx = a.left + slot * i + slot / 2;
        const bh = Math.max(2, (d.value / max) * (a.bottom - a.top));
        ctx.fillStyle = d.color;
        roundRect(cx - barW / 2, a.bottom - bh, barW, bh, Math.min(10, barW / 4));
        ctx.fill();
        text(String(d.value), cx, a.bottom - bh - 13, valueColor, small ? 11 : 13, 700);
        text(d.label, cx, h - 20, labelColor, small ? 11 : 13, 500);
      });
    }

    function drawLine(w, h) {
      const a = area(w, h);
      const n = data.length;
      const max = Math.max(...data.map((d) => d.value), 1);
      const step = n > 1 ? (a.right - a.left - 40) / (n - 1) : 0;
      const pt = (i) => ({
        x: a.left + 20 + step * i + (n === 1 ? (a.right - a.left - 40) / 2 : 0),
        y: a.bottom - (data[i].value / max) * (a.bottom - a.top - 10),
      });
      ctx.lineWidth = 3;
      ctx.strokeStyle = lineColor;
      ctx.beginPath();
      data.forEach((d, i) => {
        const p = pt(i);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
      const small = w < 480;
      data.forEach((d, i) => {
        const p = pt(i);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();
        text(String(d.value), p.x, p.y - 18, valueColor, small ? 11 : 13, 700);
        text(d.label, p.x, h - 20, labelColor, small ? 11 : 13, 500);
      });
    }

    function drawPie(w, h) {
      const total = data.reduce((s, d) => s + Math.max(0, d.value), 0) || 1;
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.32;
      let start = -Math.PI / 2;
      const small = w < 480;
      data.forEach((d) => {
        const ang = (Math.max(0, d.value) / total) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, start + ang);
        ctx.closePath();
        ctx.fillStyle = d.color;
        ctx.fill();
        const mid = start + ang / 2;
        // label outside the slice, kept inside the canvas
        const lx = Math.min(w - 40, Math.max(40, cx + Math.cos(mid) * (r + 30)));
        const ly = Math.min(h - 12, Math.max(12, cy + Math.sin(mid) * (r + 22)));
        text(d.label, lx, ly, labelColor, small ? 11 : 13, 600);
        start += ang;
      });
    }

    function drawRadar(w, h) {
      const n = data.length;
      if (n < 3) return drawBar(w, h); // a radar needs at least three points
      const max = Math.max(...data.map((d) => d.value), 1);
      const cx = w / 2;
      const cy = h / 2 + 4;
      const r = Math.min(w, h) * 0.32;
      const ang = (i) => (i / n) * Math.PI * 2 - Math.PI / 2;
      ctx.lineWidth = 1;
      ctx.strokeStyle = gridColor;
      for (let level = 1; level <= 4; level++) {
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          const rr = (r * level) / 4;
          const x = cx + rr * Math.cos(ang(i));
          const y = cy + rr * Math.sin(ang(i));
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.beginPath();
      data.forEach((d, i) => {
        const rr = (d.value / max) * r;
        const x = cx + rr * Math.cos(ang(i));
        const y = cy + rr * Math.sin(ang(i));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.save();
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = lineColor;
      ctx.fill();
      ctx.restore();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = lineColor;
      ctx.stroke();
      const small = w < 480;
      data.forEach((d, i) => {
        const rr = (d.value / max) * r;
        ctx.beginPath();
        ctx.arc(cx + rr * Math.cos(ang(i)), cy + rr * Math.sin(ang(i)), 6, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();
        const lx = Math.min(w - 40, Math.max(40, cx + (r + 26) * Math.cos(ang(i))));
        const ly = Math.min(h - 12, Math.max(12, cy + (r + 18) * Math.sin(ang(i))));
        text(d.label, lx, ly, labelColor, small ? 11 : 13, 600);
      });
      return undefined;
    }

    function draw() {
      const container = canvas.parentElement;
      if (!container) return;
      const width = container.clientWidth;
      if (width < 50) return;
      const height = Math.max(240, Math.min(460, width * 0.56));
      const dpr = window.devicePixelRatio || 1;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (!data.length) {
        text(__("No data yet", "section-collection"), width / 2, height / 2, labelColor, 15, 500);
        return;
      }
      if (options?.chartType !== "pie" && options?.chartType !== "radar") drawGrid(width, height);
      switch (options?.chartType) {
        case "line":
          drawLine(width, height);
          break;
        case "pie":
          drawPie(width, height);
          break;
        case "radar":
          drawRadar(width, height);
          break;
        default:
          drawBar(width, height);
      }
    }

    draw();
    const ro = new ResizeObserver(() => draw());
    ro.observe(canvas.parentElement);
    // redraw once the site's web fonts are ready so canvas text uses them
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    return () => ro.disconnect();
  }, [JSON.stringify(data), JSON.stringify(options), JSON.stringify(styles)]);

  // text alternative for screen readers: the canvas itself is just pixels
  const summary = data.map((d) => `${d.label}: ${d.value}`).join(", ");

  return (
    <section className="bpsc-chartBlock" ref={rootRef}>
      <div className="chart-section">
        <div className="chart-container">
          <canvas
            className="bpsc-chart-canvas"
            ref={canvasRef}
            role="img"
            /* translators: %s: list of "label: value" pairs */
            aria-label={sprintf(__("Chart. %s", "section-collection"), summary)}
          />
        </div>
        {options?.isDataPanel && (
          <div className="data-panel">
            <h4>{styles?.dataPanel?.title || __("Data", "section-collection")}</h4>
            <ul className="data-items">
              {data.map((item, idx) => (
                <li className="data-item" key={idx}>
                  <span className="color-badge" style={{ "--item-color": item.color }} aria-hidden="true" />
                  <span className="item-info">
                    <span className="item-label">
                      {item.label}
                      <span className="item-hex" style={{ background: item.color }} aria-hidden="true" />
                    </span>
                    <span className="item-value">{item.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default ChartSection;
