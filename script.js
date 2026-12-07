'use strict';
// Set these only when your public-safe CV and video are ready.
const settings = { showResume: true, videoUrl: '' };
const root = document.documentElement;
try { const saved = localStorage.getItem('portfolio-theme'); if (saved === 'light' || saved === 'dark') root.dataset.theme = saved; } catch {}
document.getElementById('theme').addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {} });
document.getElementById('year').textContent = new Date().getFullYear();
if (settings.showResume) document.getElementById('cv').hidden = false;
if (settings.videoUrl.startsWith('https://')) { const link = document.getElementById('demo-video'); link.href = settings.videoUrl; link.hidden = false; }
