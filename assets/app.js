
document.addEventListener("DOMContentLoaded", () => {
  const audio = new Audio("/assets/melina_soft_piano.wav");
  audio.loop = true;
  audio.volume = 0.35;

  const savedTime = sessionStorage.getItem("musicTime");
  if (savedTime) audio.currentTime = Number(savedTime);

  const button = document.createElement("button");
  button.textContent = "♫ پخش موسیقی";
  button.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 15px;
    z-index: 9999;
    padding: 12px 18px;
    border: 1px solid #ff8fc8;
    border-radius: 30px;
    background: #101329;
    color: white;
    font-size: 14px;
    cursor: pointer;
    box-shadow: 0 0 15px #ff8fc855;
  `;

  document.body.appendChild(button);

  let playing = false;

  async function playMusic() {
    try {
      await audio.play();
      playing = true;
      button.textContent = "♫ توقف موسیقی";
    } catch {
      button.textContent = "♫ پخش موسیقی";
    }
  }

  button.addEventListener("click", async () => {
    if (playing) {
      audio.pause();
      playing = false;
      button.textContent = "♫ پخش موسیقی";
    } else {
      await playMusic();
    }
  });

  audio.addEventListener("timeupdate", () => {
    sessionStorage.setItem("musicTime", audio.currentTime);
  });

  window.addEventListener("pagehide", () => {
    sessionStorage.setItem("musicTime", audio.currentTime);
  });

  playMusic();
});

