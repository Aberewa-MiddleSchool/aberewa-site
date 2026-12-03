'use strict';

window.RODACharacterReveal = (() => {
  const source = new URL('constanca-reveal.mp4', document.currentScript.src);
  let close;

  function play(screen, finished) {
    if (close) return;
    const overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Constança’s reveal');
    overlay.setAttribute('aria-modal', 'true');
    overlay.dataset.characterReveal = '';
    overlay.style.cssText = 'position:absolute;inset:0;z-index:1100;background:#100b10;color:white;display:flex;flex-direction:column;padding:8px';
    const video = document.createElement('video');
    video.title = 'Constança’s reveal';
    video.controls = true;
    video.playsInline = true;
    video.style.cssText = 'flex:1;width:100%;min-height:0';
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.textContent = 'B · Skip video';
    skip.style.alignSelf = 'center';

    function keydown(event) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      event.stopImmediatePropagation();
      close?.();
    }
    close = () => {
      document.removeEventListener('keydown', keydown, true);
      video.pause();
      overlay.remove();
      close = null;
      finished();
    };
    document.addEventListener('keydown', keydown, true);
    skip.onclick = () => close?.();
    video.onended = video.onerror = () => close?.();
    video.src = source.href;
    overlay.append(video, skip);
    screen.append(overlay);
    skip.focus();
    video.play().catch(() => {}); // Native controls remain available when autoplay is blocked.
  }

  return {play, skip:() => close?.()};
})();
