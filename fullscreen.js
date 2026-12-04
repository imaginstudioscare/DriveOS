function enterMobileFullscreen() {
  const docEl = document.documentElement;
  const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;

  if (!isFullscreen) {
    if (docEl.requestFullscreen) {
      docEl.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    } else if (docEl.webkitRequestFullscreen) {
      docEl.webkitRequestFullscreen();
    }
  }
}

// Mobile Chrome strictly requires 'click' (not touchstart/pointerdown) for fullscreen
window.addEventListener('click', enterMobileFullscreen, true);
