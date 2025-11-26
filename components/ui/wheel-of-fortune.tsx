"use client";
import { useEffect, useRef } from "react";
import * as d3 from "d3";

type Item = { title: string; description?: string };

export default function WheelOfFortune({
  data,
  onResult,
}: {
  data: Item[];
  onResult?: (item: Item) => void;
}) {
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const containerEl = chartRef.current;
    if (!containerEl || !data || data.length === 0) return;

    // cleanup previous
    d3.select(containerEl).selectAll("*").remove();

    const padding = { top: 0, right: 0, bottom: 0, left: 0 };
    const w = 350 - padding.left - padding.right;
    const h = 350 - padding.top - padding.bottom;
    const r = Math.min(w, h) / 2;

    let rotation = 0;
    let oldrotation = 0;
    let picked = -1;
    const oldpick: number[] = [];

    const color = d3.scaleOrdinal(d3.schemeTableau10);

    const svg = d3
      .select(containerEl)
      .append("svg")
      .attr("width", w + padding.left + padding.right)
      .attr("height", h + padding.top + padding.bottom);

    const g = svg
      .append("g")
      .attr(
        "transform",
        `translate(${w / 2 + padding.left},${h / 2 + padding.top})`
      );

    // groupe interne qu'on fera tourner (on garde g uniquement pour la translation et le bouton central)
    const vis = g.append("g").attr("class", "vis");

    const pie = d3
      .pie<Item>()
      .sort(null)
      .value(() => 1);
    const arcsData = pie(data);

    const arc = d3.arc<d3.PieArcDatum<Item>>().innerRadius(0).outerRadius(r);

    const arcs = vis
      .selectAll("g.slice")
      .data(arcsData)
      .join("g")
      .attr("class", "slice");

    arcs
      .append("path")
      .attr("fill", (_, i) => color(String(i)) as string)
      .attr("d", (d) => arc(d) as string);

    // --- Simple label width control ---
    const fontSize = 20; // px, ajuste si besoin
    const labelMaxWidth = 100; // px → change cette valeur pour limiter la largeur du texte
    const approxCharWidth = fontSize * 0.6; // estimation simple
    const maxLineChars = Math.max(
      4,
      Math.floor(labelMaxWidth / approxCharWidth)
    );

    function wrapText(text: string, maxChars: number) {
      const words = text.split(" ");
      const lines: string[] = [];
      let line = "";
      for (const w of words) {
        const test = line ? line + " " + w : w;
        if (test.length > maxChars) {
          if (line) lines.push(line);
          line = w;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines;
    }

    arcs
      .append("text")
      .attr("transform", function (d) {
        const angle = (d.startAngle + d.endAngle) / 2;
        const rotate = (angle * 180) / Math.PI - 90;
        const translate = r - 50; // distance from center, ajuste si besoin
        return `rotate(${rotate})translate(${translate})`;
      })
      .style("font-weight", "bold")
      .attr("text-anchor", "middle")
      .style("fill", "#fff")
      .style("font-family", "chantal, sans-serif")
      .style("font-size", `${fontSize}px`)
      .style("font-", `${fontSize}px`)
      .each(function (_d, i) {
        const title = data[i].title ?? "";
        const lines = wrapText(title, maxLineChars);
        const lineHeight = fontSize * 1.05;
        const startY = -((lines.length - 1) * lineHeight) / 2;
        const el = d3.select(this);
        el.selectAll("tspan").remove();
        lines.forEach((ln, idx) => {
          el.append("tspan")
            .attr("x", 0)
            .attr("y", startY + idx * lineHeight)
            .attr("dy", 0)
            .text(ln);
        });
      });

    // pointer
    svg
      .append("g")
      .attr(
        "transform",
        `translate(${w + padding.left + padding.right},${h / 2 + padding.top})`
      )
      .append("path")
      .attr("d", `M-${r * 0.15},0L0,${r * 0.05}L0,-${r * 0.05}Z`)
      .attr("fill", "white");

    // center button
    g.append("circle")
      .attr("r", 50)
      .style("fill", "white")
      .style("cursor", "pointer");
    g.append("text")
      .attr("x", 0)
      .attr("y", 8)
      .style("font-family", "inter, sans-serif")
      .attr("text-anchor", "middle")
      .text("SPIN")
      .style("font-weight", "bold")
      .style("font-size", "20px");

    function rotTween(old: number, newRot: number) {
      const i = d3.interpolateNumber(old % 360, newRot);
      return (t: number) => `rotate(${i(t)})`;
    }

    function spin() {
      g.on("click", null);

      if (oldpick.length === data.length) {
        g.on("click", null);
        return;
      }

      const ps = 360 / data.length;
      const rng = Math.floor(Math.random() * 1440 + 360);
      rotation = Math.round(rng / ps) * ps;

      picked = Math.round(data.length - (rotation % 360) / ps);
      picked = picked >= data.length ? picked % data.length : picked;

      if (oldpick.indexOf(picked) !== -1) {
        spin();
        return;
      } else {
        oldpick.push(picked);
      }

      rotation += 90 - Math.round(ps / 2);

      // on applique la rotation sur le groupe interne "vis" (la translation reste sur "g")
      vis
        .transition()
        .duration(6000)
        .attrTween("transform", () => rotTween(oldrotation, rotation))
        .on("end", () => {
          oldrotation = rotation;
          g.on("click", spin);
          const item = data[picked] ?? {};
          // notify parent that spin finished and provide selected item
          try {
            onResult?.(item);
          } catch (e) {
            // silent
          }
        });
    }

    // on attache le click sur g (bouton central reste fonctionnel) — rotation cible : vis
    g.on("click", spin);

    return () => {
      d3.select(containerEl).selectAll("*").remove();
    };
  }, [data, onResult]);

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 550,
      }}
    >
      <div
        ref={chartRef}
        style={{ width: 500, height: 500, position: "relative" }}
      />
    </div>
  );
}
