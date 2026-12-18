// Turns the list in links.js into the tiles on the page.

const ICONS = {
  book: "M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14",
  calendar: "M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M8 3v4M16 3v4",
  school: "M12 4 1.500 9 12 14l10.500-5zM6 11.500V17c3.500 2.500 8.500 2.500 12 0v-5.500M22.500 9v6",
  person: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.500-6 8-6s8 2 8 6",
  moon: "M20 14.500A8.500 8.500 0 1 1 9.500 4 7 7 0 0 0 20 14.500z",
  link: "M7 17 17 7M9 7h8v8",
};

const grid = document.getElementById("tiles");

function makeIcon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const attributes = {
    viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2",
    "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true",
  };
  for (const key in attributes) svg.setAttribute(key, attributes[key]);
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", ICONS[name] || ICONS.link);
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
  label.textContent = link.name;
  tile.append(makeIcon(link.icon), label);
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
