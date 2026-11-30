const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
const colorInput = document.getElementById("color");
const clearButton = document.getElementById("clear");
let channel;
let drawing = false;
let previousPoint;

context.lineWidth = 10;
context.lineCap = "round";
context.lineJoin = "round";

function colorValue() {
  const value = colorInput.value.slice(1);
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ];
}

function pointFor(event) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)),
    y: Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height)),
  };
}

function drawLine(x, y, x2, y2, color) {
  context.strokeStyle = `rgb(${color[0]}, ${color[1]}, ${color[2]})`;
  context.beginPath();
  context.moveTo(x * canvas.width, y * canvas.height);
  context.lineTo(x2 * canvas.width, y2 * canvas.height);
  context.stroke();
}

function sendDraw(point, previous) {
  if (channel) {
    channel.plsend({
      event: "draw",
      color: colorValue(),
      x: point.x,
      y: point.y,
      x2: previous.x,
      y2: previous.y,
    });
  }
}

canvas.addEventListener("pointerdown", (event) => {
  drawing = true;
  canvas.setPointerCapture(event.pointerId);
  previousPoint = pointFor(event);
});

canvas.addEventListener("pointermove", (event) => {
  if (!drawing) return;
  const point = pointFor(event);
  drawLine(previousPoint.x, previousPoint.y, point.x, point.y, colorValue());
  sendDraw(point, previousPoint);
  previousPoint = point;
});

function stopDrawing(event) {
  if (!drawing) return;
  drawing = false;
  canvas.releasePointerCapture(event.pointerId);
  previousPoint = undefined;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

colorInput.addEventListener("input", () => {
  context.strokeStyle = `rgb(${colorValue().join(", ")})`;
});

clearButton.addEventListener("click", () => {
  context.clearRect(0, 0, canvas.width, canvas.height);
  if (channel) channel.plsend({ event: "clear" });
});

PL.app_channel().then((connectedChannel) => {
  if (!connectedChannel) return;
  channel = connectedChannel;
  channel.onmessage = (event) => {
    const message = JSON.parse(event.data);
    for (const line of message.lines || []) {
      drawLine(line[0], line[1], line[2], line[3], line[5] || colorValue());
    }
  };
});
