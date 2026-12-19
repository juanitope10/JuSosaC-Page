/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
  navToggle = document.getElementById('nav-toggle'),
  navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => navMenu.classList.add('show-menu'))
}

/*===== MENU HIDDEN =====*/
if (navClose && navMenu) {
  navClose.addEventListener('click', () => navMenu.classList.remove('show-menu'))
}

/*==================== STYLE SWITCHER ====================*/
const styleSwitcher = document.getElementById('style-switcher'),
  styleToggler = document.getElementById('style-toggler')

if (styleSwitcher && styleToggler) {
  styleToggler.addEventListener('click', () => styleSwitcher.classList.toggle('show-switcher'))
}

/*==================== DARK LIGHT THEME ====================*/
const themeBtn = document.getElementById('theme-btn'),
  root = document.documentElement

const syncThemeIcon = () => {
  if (!themeBtn) return
  const dark = root.classList.contains('dark-theme')
  themeBtn.innerHTML = dark ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>'
}
syncThemeIcon()

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    root.classList.toggle('dark-theme')
    localStorage.setItem('theme', root.classList.contains('dark-theme') ? 'dark' : 'light')
    syncThemeIcon()
  })
}

/*==================== COLORS ====================*/
document.querySelectorAll('.color-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const hue = btn.dataset.hue
    root.style.setProperty('--hue', hue)
    localStorage.setItem('hue', hue)
  })
})
