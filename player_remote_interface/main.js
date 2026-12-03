const playButton = document.getElementById("play_button");
let channel;
let playing = false;

playButton.addEventListener("click", () => {
  if (!channel) return;
  playing = !playing;
  playButton.textContent = playing ? "Pause" : "Play";
  channel.plsend({ action: playing ? "play" : "pause" });
});

PL.app_channel().then((connectedChannel) => {
  if (!connectedChannel) return;
  channel = connectedChannel;
  playButton.disabled = false;
});
