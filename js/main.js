// Entry module: robustly load Phaser then start the game
import { runSelfTests } from './selfTests.js';

// Multi-CDN loader avoids generic "Script error. Line: 0"
function loadPhaser() {
  return new Promise((resolve, reject) => {
    const cdns = [
      'https://cdn.jsdelivr.net/npm/phaser@3.70.0/dist/phaser.min.js',
      'https://unpkg.com/phaser@3.70.0/dist/phaser.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/phaser/3.70.0/phaser.min.js'
    ];
    let tried = 0;
    function tryNext(){
      if (window.Phaser) { resolve(window.Phaser); return; }
      if (tried >= cdns.length) { reject(new Error('All Phaser CDNs failed.')); return; }
      const url = cdns[tried++];
      const s = document.createElement('script');
      s.src = url; s.async = true; s.crossOrigin = 'anonymous';
      s.onload = () => (window.Phaser ? resolve(window.Phaser) : tryNext());
      s.onerror = () => {
        const el = document.getElementById('testBanner');
        if (el){ el.textContent = 'CDN failed: ' + url + ' — trying next…'; el.style.display='block'; }
        tryNext();
      };
      document.head.appendChild(s);
    }
    tryNext();
  });
}

// Global error overlay
(function attachGlobalErrorHandlers(){
  function showError(message){
    const el = document.getElementById('errorBox');
    if (!el) return;
    el.innerHTML = message + '<br><button id="retryBtn">Retry</button>';
    const ov = document.getElementById('errorOverlay');
    if (ov){ ov.style.display = 'flex'; }
    const rb = document.getElementById('retryBtn');
    if (rb){ rb.onclick = () => location.reload(); }
  }
  window.addEventListener('error', function (e) {
    const parts = [e.message || '(no message)'];
    if (e.filename) parts.push('\nFile: ' + e.filename);
    if (typeof e.lineno === 'number') parts.push('\nLine: ' + e.lineno);
    if (e.error && e.error.stack) parts.push('\n' + e.error.stack);
    showError('Error: ' + parts.join(' '));
    console.error('Global error:', e);
  });
  window.addEventListener('unhandledrejection', function (e) {
    showError('Unhandled promise rejection: ' + (e.reason && e.reason.stack || e.reason));
    console.error('Unhandled rejection:', e);
  });
})();

// Run extra formatting tests so we catch newline issues early
runSelfTests();

// Boot once Phaser is loaded, then dynamically import scenes
loadPhaser().then(async () => {
  const { default: BootScene } = await import('./scenes/BootScene.js');
  const { default: PlayScene } = await import('./scenes/PlayScene.js');
  const { default: HUDScene }  = await import('./scenes/HUDScene.js');
  const { createGameConfig }   = await import('./config.js');
  const config = createGameConfig([BootScene, PlayScene, HUDScene]);
  new window.Phaser.Game(config);
}).catch(err => {
  const el = document.getElementById('testBanner');
  if (el){ el.textContent = 'Could not load Phaser: ' + err.message; el.style.display='block'; }
  console.error(err);
});
