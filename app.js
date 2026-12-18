// Turns the list in links.js into the tiles on the page.

const ICONS = {
  book: "M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14",
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  school: "M12 4 1.500 9 12 14l10.500-5zM6 11.500V17c3.500 2.500 8.500 2.500 12 0v-5.500M22.500 9v6",
  person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.500-6 8-6s8 2 8 6",
  moon: "M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500z",
  link: "M7 17 17 7M9 7h8v8",
};

// The faint drawing in the corner of each tile, matched to its icon.
const ART = {
  // a graph with a sine wave
  book: { size: "0 0 200 120", path: "M14 6v108M4 60h190M188 55l6 5-6 5M9 12l5-6 5 6M14 60c14-58 30-58 44 0s30 58 44 0 30-58 44 0 24 46 34 22M36 56v8M58 56v8M80 56v8M102 56v8M124 56v8M146 56v8" },
  // a weekly timetable
  calendar: { size: "0 0 120 120", path: "M8 8h22v22H8zM49 8h22v22H49zM90 8h22v22H90zM8 49h22v22H8zM49 49h22v22H49zM90 49h22v22H90zM8 90h22v22H8zM49 90h22v22H49zM90 90h22v22H90zM13 19l5 5 8-10M54 60l5 5 8-10M95 19l5 5 8-10M95 101l5 5 8-10" },
  // forms with ticks
  school: { size: "0 0 130 100", path: "M42 14V10a6 6 0 0 1 6-6h70a6 6 0 0 1 6 6v68a6 6 0 0 1-6 6h-8M12 20h86a6 6 0 0 1 6 6v64a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6zM20 40l5 5 9-10M46 41h42M20 60l5 5 9-10M46 61h42M20 80l5 5 9-10M46 81h26" },
  // a row of arches
  person: { size: "0 0 150 100", path: "M4 96h142M10 96V50a20 20 0 0 1 40 0v46M55 96V40a20 20 0 0 1 40 0v56M100 96V50a20 20 0 0 1 40 0v46M19 96V52a11 11 0 0 1 22 0v44M64 96V42a11 11 0 0 1 22 0v54M109 96V52a11 11 0 0 1 22 0v44M75 12V4" },
};

const grid = document.getElementById("tiles");

function makeDrawing(size, shape, strokeWidth) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const attributes = {
    viewBox: size, fill: "none", stroke: "currentColor", "stroke-width": strokeWidth,
    "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true",
  };
  for (const key in attributes) svg.setAttribute(key, attributes[key]);
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", shape);
  svg.append(path);
  return svg;
}

LINKS.forEach((link, i) => {
  const tile = document.createElement("a");
  tile.className = "tile";
  tile.href = link.url;
  tile.target = "_blank";
  tile.rel = "noopener noreferrer";

  // First and last tiles are wide. With an odd number in between,
  // the second tile is tall so there is never an empty gap.
  const last = LINKS.length - 1;
  const between = LINKS.length - 2;
  if (i === 0 || i === last || between === 1) tile.classList.add("wide");
  else if (i === 1 && between % 2 === 1) tile.classList.add("tall");
  if (i === last && i > 0) tile.classList.add("night");

  const label = document.createElement("span");
  label.className = "label";
  label.textContent = link.name;
  if (link.note) {
    const note = document.createElement("small");
    note.textContent = link.note;
    label.append(note);
  }

  const art = ART[link.icon];
  if (art) {
    const drawing = makeDrawing(art.size, art.path, 2);
    drawing.classList.add("art");
    drawing.setAttribute("preserveAspectRatio", "xMaxYMin meet");
    tile.append(drawing);
  }
  tile.append(makeDrawing("0 0 24 24", ICONS[link.icon] || ICONS.link, 2), label);
  grid.append(tile);
});

// Makes all the tiles share one gradient, whatever the screen size.
function alignGradient() {
  for (const tile of grid.querySelectorAll(".tile:not(.night)")) {
    tile.style.backgroundSize = `${grid.offsetWidth}px ${grid.offsetHeight}px`;
    tile.style.backgroundPosition =
      `${grid.offsetLeft - tile.offsetLeft}px ${grid.offsetTop - tile.offsetTop}px`;
  }
}

new ResizeObserver(alignGradient).observe(grid);

// The greeting (PC only) and today's date at the top.
function showToday() {
  const now = new Date();
  const hour = now.getHours();
  const part = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  document.getElementById("greeting").textContent = `Good ${part}`;
  document.getElementById("date").textContent =
    now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}
showToday();
// Refresh it when you come back to a tab that was left open.
document.addEventListener("visibilitychange", showToday);
