const type = "dashboard";
const controls = document.getElementById("controls");
const output = document.getElementById("output");

function button(label, action) {
  const b = document.createElement("button");
  b.textContent = label;
  b.onclick = action;
  controls.appendChild(b);
}

if (type === "timer") {
  let seconds = 60;
  let interval;
  output.textContent = "60 seconds remaining";
  button("Start timer", () => {
    clearInterval(interval);
    seconds = 60;
    interval = setInterval(() => {
      seconds--;
      output.textContent = seconds + " seconds remaining";
      if (seconds <= 0) clearInterval(interval);
    }, 1000);
  });
  button("Reset", () => {
    clearInterval(interval);
    seconds = 60;
    output.textContent = "60 seconds remaining";
  });
} else if (type === "typing") {
  const input = document.createElement("input");
  input.placeholder = "Type something here...";
  input.style.width = "100%";
  controls.appendChild(input);
  const start = Date.now();
  input.addEventListener("input", () => {
    const minutes = Math.max((Date.now() - start) / 60000, 0.01);
    const words = input.value.trim().split(/\s+/).filter(Boolean).length;
    output.textContent = Math.round(words / minutes) + " WPM";
  });
} else if (type === "notes") {
  const input = document.createElement("textarea");
  input.placeholder = "Write your notes...";
  input.style.width = "100%";
  input.style.minHeight = "120px";
  controls.appendChild(input);
  button("Clear notes", () => input.value = "");
} else if (type === "chess") {
  const board = document.createElement("div");
  board.style.cssText = "display:grid;grid-template-columns:repeat(8,1fr);gap:2px";
  for (let i = 0; i < 64; i++) {
    const square = document.createElement("button");
    square.textContent = ["♜","♞","♝","♛","♚","♝","♞","♜"][i % 8];
    square.style.cssText = "padding:12px 0;margin:0;background:" +
      ((Math.floor(i/8)+i)%2 ? "#725c91" : "#d7c5e8");
    square.style.color = "#17121e";
    board.appendChild(square);
  }
  controls.appendChild(board);
  output.textContent = "Chessboard preview";
} else {
  button("Test interaction", () => {
    output.textContent = "Everything is working. Welcome to WeatherX!";
  });
}
