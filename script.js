
onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);
    
  };
window.addEventListener("DOMContentLoaded", () => {
    const polaroid = document.querySelector(".polaroid");
    const overlay = document.getElementById("flashOverlay");

    console.log(polaroid, overlay); // 

    polaroid.addEventListener("click", () => {
        overlay.classList.add("show");

        setTimeout(() => {
            overlay.classList.remove("show");
        }, 150);
    });
});


window.addEventListener("DOMContentLoaded", () => {
    const polaroid = document.querySelector(".polaroid");
    const overlay = document.getElementById("flashOverlay");
    const clickSound = document.getElementById("clickSound");

    polaroid.addEventListener("click", () => {

        // restart sound every click
        clickSound.currentTime = 0;
        clickSound.play();

        // flash effect
        overlay.classList.add("show");

        setTimeout(() => {
            overlay.classList.remove("show");
        }, 150);
    });
});
const soundButton = document.getElementById("soundButton");
const specialSound = document.getElementById("specialSound");

soundButton.addEventListener("click", () => {
    specialSound.currentTime = 0;
    specialSound.play();
});
const bgMusic = document.getElementById("bgMusic");
const flowers = document.querySelector(".flowers");

flowers.addEventListener("click", () => {
    bgMusic.play(loop = true);
});
const musicBtn = document.getElementById("musicBtn");
const secondMusic = document.getElementById("secondMusic");

let isPlaying = false;

musicBtn.addEventListener("click", async () => {
  try {
    if (!isPlaying) {
      await secondMusic.play();
      musicBtn.textContent = "⏸ Pause Special Music";
    } else {
      secondMusic.pause();
      musicBtn.textContent = "🎵 Play Special Music";
    }

    isPlaying = !isPlaying;
  } catch (err) {
    console.log("Audio error:", err);
  }
});
const sparkleContainer = document.getElementById("sparkle-container");

document.addEventListener("mousemove", (e) => {
    createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");

    // random slight offset so it looks natural
    const offsetX = (Math.random() - 0.5) * 20;
    const offsetY = (Math.random() - 0.5) * 20;

    sparkle.style.left = x + offsetX + "px";
    sparkle.style.top = y + offsetY + "px";

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 800);
}
const bookOverlay = document.getElementById("bookOverlay");

// click interaction
("click", ()=> {
    bookBtn.classList.add("clicked");

    // open overlay
    bookOverlay.classList.add("show");

    // remove click animation reset
    setTimeout(() => {
        bookBtn.classList.remove("clicked");
    }, 200);
});

// optional hover sound / effect later if you want
document.addEventListener("DOMContentLoaded", () => {
  const bookIcon = document.querySelector(".book-icon");
  const overlay = document.getElementById("bookOverlay");
  const closeBtn = document.querySelector(".close-book");

  if (!bookIcon || !overlay || !closeBtn) return;

  bookIcon.addEventListener("click", () => {
    overlay.classList.add("show");
  });

  closeBtn.addEventListener("click", () => {
    overlay.classList.remove("show");
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.classList.remove("show");
    }
  });
});