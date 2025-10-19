// Tiny runtime tests to catch formatting pitfalls early
export function runSelfTests(){
  const failures = [];
  try {
    const list = ['A','B','C'];
    const bullets = '\u2022 ' + list.join('\n\u2022 ');
    if (!bullets.includes('\n\u2022 ') && !bullets.includes('\n• ')) {
      failures.push('Bullet join should include \\n before each bullet.');
    }
    if ((bullets.split('\n').length) !== list.length) {
      failures.push('Bullet newline rendering mismatch');
    }
  } catch (e) { failures.push('Bullet join threw: ' + e.message); }

  try {
    const tips = 'Troubleshooting:\n\u2022 a\n\u2022 b';
    const lines = tips.split('\n');
    if (lines.length !== 3) failures.push('Tips newline formatting broken');
  } catch (e) { failures.push('Tips build threw: ' + e.message); }

  try {
    // Avoid optional chaining in source
    const srcOK = !/\?\./.test(document.documentElement.innerHTML);
    if (!srcOK) failures.push('Optional chaining found; may break older runtimes');
  } catch (e) { failures.push('Compat test threw: ' + e.message); }

  try {
    const L = [5,6,7];
    if (L.reduce((a,b)=>a+b,0) !== 18) failures.push('Level goal sum mismatch');
  } catch (e) { failures.push('Level sanity threw: ' + e.message); }

  if (failures.length){
    const el = document.getElementById('testBanner');
    if (el){ el.textContent = 'Self‑tests: ' + failures.join(' | '); el.style.display='block'; }
    console.warn('Self‑tests failed:', failures);
  }
}
