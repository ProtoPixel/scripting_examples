const colors = {
  red: { r: 255, g: 0, b: 0 },
  green: { r: 0, g: 255, b: 0 },
  blue: { r: 0, g: 0, b: 255 },
};

let channel;

function sendColor(color) {
  if (channel) channel.plsend(color);
}

function updateBackground(event) {
  const message = JSON.parse(event.data);
  document.body.style.backgroundColor = `rgb(${message.r}, ${message.g}, ${message.b})`;
}

for (const [id, color] of Object.entries(colors)) {
  const button = document.getElementById(id);
  button.addEventListener("click", () => sendColor(color));
  button.disabled = true;
}

PL.app_channel().then((connectedChannel) => {
  if (!connectedChannel) return;
  channel = connectedChannel;
  channel.onmessage = updateBackground;
  for (const button of document.querySelectorAll("button")) {
    button.disabled = false;
  }
});
