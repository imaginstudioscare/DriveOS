function autoFullscreen() {
  const el = document.documentElement;
  if (!document.fullscreenElement) {
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
  }
}

// Triggers fullscreen on the very first touch or click anywhere on the page
window.addEventListener('pointerdown', autoFullscreen, { once: true });
