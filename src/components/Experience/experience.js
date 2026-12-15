import React, { useEffect, useRef, useState } from "react";
import "./experience.css";
import Reveal from "../Reveal/Reveal";
import experienceData from "../../data/experience.json";

// Career map drawn like a transit line: one station per role, evenly spaced in
// chronological order, on one of three tracks. Spacing is by order, not by time,
// so the map tells the story of the path without showing gaps between roles.
// Exact dates live in the detail card.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const toIndex = (ym) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};
const formatMonth = (idx) => `${MONTHS[idx % 12]} ${Math.floor(idx / 12)}`;
const formatDuration = (months) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
};

const today = new Date();
const NOW = today.getFullYear() * 12 + today.getMonth();

const { lanes, entries } = experienceData;
const laneIndex = Object.fromEntries(lanes.map((l, i) => [l.id, i]));
const laneLabel = Object.fromEntries(lanes.map((l) => [l.id, l.label]));

// One station per role, oldest first.
const stations = entries
  .flatMap((entry, entryIdx) =>
    entry.roles.map((role, roleIdx) => {
      const start = toIndex(role.start);
      const end = role.end ? toIndex(role.end) : NOW;
      return {
        key: `${entryIdx}-${roleIdx}`,
        entryIdx,
        lane: entry.lane,
        title: role.title,
        short: role.short || role.title,
        start,
        end,
        live: !role.end,
        period: `${formatMonth(start)} – ${role.end ? formatMonth(end) : "Present"}`,
        // Inclusive count, the way LinkedIn reports it (Jan–Jul = 7 months).
        duration: formatDuration(end - start + 1),
      };
    })
  )
  .sort((a, b) => a.start - b.start || a.end - b.end);

const defaultStation = stations.find((s) => s.live) || stations[stations.length - 1];

// Geometry, in px. Horizontal columns stretch to fill the width; when they would be
// narrower than MIN_COL the map switches to the vertical layout instead.
const MIN_COL = 66;
const LANE_H = 96;
const DOT_Y = 40; // dot center, measured from the top of its lane band
const DOT = 24; // station dot box (1.5rem)

// Narrow screens get a vertical map (newest at the top, tracks as columns), so the
// whole path always fits without sideways scrolling.
const ROW_V = 46;
const HEAD_V = 44;
const columnLanes = [...lanes].reverse(); // engineering | business | software
const laneColumn = Object.fromEntries(columnLanes.map((l, i) => [l.id, i]));

const Experience = () => {
  const [selectedKey, setSelectedKey] = useState(defaultStation.key);
  const [width, setWidth] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    const measure = () => setWidth(node.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const n = stations.length;
  const vertical = width > 0 && width < n * MIN_COL;
  const colW = vertical ? width / lanes.length : Math.max(MIN_COL, width / n);
  const plotW = vertical ? width : colW * n;
  const plotH = vertical ? HEAD_V + ROW_V * n : LANE_H * lanes.length;
  const pointOf = (s, i) =>
    vertical
      ? { x: (laneColumn[s.lane] + 0.5) * colW, y: HEAD_V + (n - 1 - i + 0.5) * ROW_V }
      : { x: (i + 0.5) * colW, y: laneIndex[s.lane] * LANE_H + DOT_Y };

  // Station box: horizontally the name sits under the dot; vertically it sits beside
  // it, on the left for the last column so it stays inside the map.
  const stationBox = (s, p) => {
    if (!vertical) return { left: p.x - colW / 2, top: p.y - DOT / 2, width: colW };
    const toLeft = laneColumn[s.lane] === columnLanes.length - 1;
    return {
      left: toLeft ? p.x + DOT / 2 - colW : p.x - DOT / 2,
      top: p.y - DOT / 2,
      width: colW,
      flexDirection: toLeft ? "row-reverse" : "row",
    };
  };

  const selected = stations.find((s) => s.key === selectedKey) || defaultStation;
  const entry = entries[selected.entryIdx];
  const entryStations = stations.filter((s) => s.entryIdx === selected.entryIdx);

  return (
    <section id="experience">
      <Reveal as="h2" className="expTitle">
        Experience
      </Reveal>
      <Reveal as="p" className="expDesc" delay={0.1}>
        From physics and instrumentation, through logistics and running my own
        businesses, into software, automation and systems analysis.
      </Reveal>

      <Reveal className="careerMap" delay={0.15}>
        <div className="careerScroll" ref={scrollRef}>
          {width > 0 && (
            <div
              className={`careerPlot ${vertical ? "isVertical" : ""}`}
              style={{ width: plotW, height: plotH }}
            >
              {lanes.map((lane, i) => (
                <div
                  key={lane.id}
                  className={`careerLane lane-${lane.id}`}
                  style={
                    vertical
                      ? { left: laneColumn[lane.id] * colW, width: colW, top: 0, height: plotH }
                      : { top: i * LANE_H, height: LANE_H }
                  }
                >
                  <span className="careerLaneLabel">{lane.label}</span>
                </div>
              ))}

              <svg className="careerLine" width={plotW} height={plotH} aria-hidden="true">
                <defs>
                  {stations.slice(1).map((s, i) => {
                    const a = pointOf(stations[i], i);
                    const b = pointOf(s, i + 1);
                    return (
                      <linearGradient
                        key={s.key}
                        id={`careerSeg-${i}`}
                        gradientUnits="userSpaceOnUse"
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                      >
                        <stop offset="0" className={`careerStop lane-${stations[i].lane}`} />
                        <stop offset="1" className={`careerStop lane-${s.lane}`} />
                      </linearGradient>
                    );
                  })}
                </defs>
                {stations.slice(1).map((s, i) => {
                  const a = pointOf(stations[i], i);
                  const b = pointOf(s, i + 1);
                  // Straight within a track; a smooth S-curve when switching tracks.
                  let d = `M${a.x},${a.y} L${b.x},${b.y}`;
                  if (vertical && a.x !== b.x) {
                    const mid = (a.y + b.y) / 2;
                    d = `M${a.x},${a.y} C${a.x},${mid} ${b.x},${mid} ${b.x},${b.y}`;
                  } else if (!vertical && a.y !== b.y) {
                    const mid = (a.x + b.x) / 2;
                    d = `M${a.x},${a.y} C${mid},${a.y} ${mid},${b.y} ${b.x},${b.y}`;
                  }
                  return <path key={s.key} d={d} stroke={`url(#careerSeg-${i})`} />;
                })}
              </svg>

              {stations.map((s, i) => {
                const p = pointOf(s, i);
                const isSelected = s.key === selected.key;
                const sameEntry = s.entryIdx === selected.entryIdx;
                return (
                  <button
                    key={s.key}
                    type="button"
                    className={[
                      "careerStation",
                      `lane-${s.lane}`,
                      isSelected && "isSelected",
                      !isSelected && sameEntry && "isSibling",
                      s.live && "isLive",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={stationBox(s, p)}
                    onClick={() => setSelectedKey(s.key)}
                    aria-pressed={isSelected}
                    aria-label={`${s.title}, ${entries[s.entryIdx].company}`}
                  >
                    <span className="careerDot" />
                    <span className="careerStationName">{s.short}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <p className="careerHint">Select a station to see the role.</p>
      </Reveal>

      <div
        key={selected.key}
        className={`careerDetail lane-${selected.lane}`}
        aria-live="polite"
      >
        <div className="careerDetailMain">
          <span className="careerDetailLane">{laneLabel[selected.lane]}</span>
          <h3 className="careerDetailTitle">{selected.title}</h3>
          <p className="careerDetailCompany">{entry.company}</p>
          <p className="careerDetailMeta">
            {selected.period} · {selected.duration}
            {entry.meta && <> · {entry.meta}</>}
          </p>

          {entryStations.length > 1 && (
            <ol className="careerLadder" aria-label={`Roles at ${entry.company}`}>
              {[...entryStations]
                .sort((a, b) => b.start - a.start)
                .map((s) => (
                  <li key={s.key}>
                    <button
                      type="button"
                      className={`careerStep ${s.key === selected.key ? "isSelected" : ""}`}
                      onClick={() => setSelectedKey(s.key)}
                    >
                      <span className="careerStepTitle">{s.title}</span>
                      <span className="careerStepPeriod">{s.period}</span>
                    </button>
                  </li>
                ))}
            </ol>
          )}
        </div>

        <div className="careerDetailSide">
          {entry.highlights?.length > 0 && (
            <ul className="careerHighlights">
              {entry.highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          )}
          {entry.tags?.length > 0 && (
            <ul className="careerTags" aria-label="Skills">
              {entry.tags.map((tag) => (
                <li key={tag} className="careerTag">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
