// darkmode.js — Aegis sustav tema
// Tamno: Aegis//Noir | Svijetlo: Aegis//Blanc

// Apply theme before paint
const savedTheme = localStorage.getItem('aegis-theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark');
}

document.addEventListener('DOMContentLoaded', () => {
  // Remove the pre-dark class from html (used only for flash prevention)
  document.documentElement.classList.remove('pre-dark');

  const toggle = document.getElementById('darkToggle');

  toggle?.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    // Also ensure html never keeps stale class
    document.documentElement.classList.remove('pre-dark');

    const theme = document.body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('aegis-theme', theme);

    // Notify nav to update logo text
    document.dispatchEvent(new Event('modeChanged'));
  });
});
