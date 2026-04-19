/**
 * Practice: Play with event listeners
 * - Use an event listener and CSS either inline or through an added class to draw a highlight around the entire grid when you hover over it with your mouse.
 * - Add an event listener to each grid cell to highlight that cell when you hover your mouse over it.
 * - Add an event listener to each grid cell to change its background color when it is clicked.
 * - Add an event listener to a specific key on the keyboard to change the background color of the whole page - from dark to light and back again.
 */

const grid = document.querySelector(".grid");

/* const toggleGridHover = (event) => {
  if (event.type === "mouseenter") {
    event.currentTarget.classList.add("gridHover");
  } else {
    event.currentTarget.classList.remove("gridHover");
  }
};

grid.addEventListener("mouseenter", toggleGridHover);
grid.addEventListener("mouseleave", toggleGridHover); */

const handleHover = (event) => {
  event.currentTarget.classList.toggle(
    "gridHover",
    event.type === "mouseenter",
  );
};

grid.addEventListener("mouseenter", handleHover);
grid.addEventListener("mouseleave", handleHover);

/* const audio = new Audio("./sounds/quack.mp3");
const cells = document.querySelectorAll(".cell");

cells.forEach((li) => {
  li.addEventListener("click", (event) => {
    audio.play();
    event.target.textContent = "🦆";
  });
});  */

// With event delegation

/* grid.addEventListener("click", (event) => {
  const cell = event.target.closest(".cell");
  if (!cell) return;
  new Audio("./sounds/quack.mp3").play();
  const isBoss = cell.classList.contains("cell19");
  cell.textContent = isBoss ? "👑🦆" : "🦆";
  cell.classList.toggle("bossDuck", isBoss);
}); */

let bossCell = null;

const cells = Array.from(document.querySelectorAll(".cell"));

grid.addEventListener("click", (event) => {
  const cell = event.target.closest(".cell");
  if (!cell) return;
  new Audio("quack.mp3").play();
  if (!bossCell) {
    bossCell = cells[Math.floor(Math.random() * cells.length)];
    // bossCell.dataset.boss = "true";
  }
  const isBoss = cell === bossCell;
  if (isBoss) {
    cell.innerText = "👑\n🦆";
    cell.classList.add("bossDuck");
  } else {
    cell.innerText = "🦆";
  }
});

/* grid.addEventListener("click", (event) => {
  const cell = event.target.closest(".cell");
  if (!cell) return;
  new Audio("./sounds/quack.mp3").play();

  if (bossCell) {
    bossCell.classList.remove("bossDuck");
    delete bossCell.dataset.boss;
    if (bossCell.textContent === "👑🦆") bossCell.textContent = "🦆";
  }

  bossCell = cell;
  bossCell.classList.add("bossDuck");
  bossCell.dataset.boss = "true";
  bossCell.textContent = "👑🦆";
}); */

const setDarkmode = (enabled) => {
  document.body.classList.toggle("darkMode", enabled);
  localStorage.setItem("darkMode", enabled);
};

setDarkmode(localStorage.getItem("darkMode") === "true");

document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() !== "d") return;

  const enabled = !document.body.classList.contains("darkMode");
  setDarkmode(enabled);
});
