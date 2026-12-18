// Turns the list in links.js into the tiles on the page.

// Simple drawn icons, for links that have no logo.
const ICONS = {
  book: "M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14",
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  school: "M12 4 1.5 9 12 14l10.5-5zM6 11.5V17c3.5 2.5 8.5 2.5 12 0v-5.5M22.5 9v6",
  person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.5-6 8-6s8 2 8 6",
  moon: "M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5z",
  link: "M7 17 17 7M9 7h8v8",
};

// Logos are styled in style.css, under "The small logo squares".
const LOGOS = ["blackboard", "qu-white", "student-services", "qu-red", "qu-portal"];

const grid = document.getElementById("tiles");

function makeBadge(name) {
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.setAttribute("aria-hidden", "true");
  if (LOGOS.includes(name)) {
    badge.classList.add(name);
    return badge;
  }
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", ICONS[name] || ICONS.link);
  svg.append(path);
  badge.append(svg);
  return badge;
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

  tile.append(makeBadge(link.icon), label);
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

// Today's date, refreshed when you come back to a tab that was left open.
function showDate() {
  document.getElementById("date").textContent =
    new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}
showDate();
document.addEventListener("visibilitychange", showDate);
