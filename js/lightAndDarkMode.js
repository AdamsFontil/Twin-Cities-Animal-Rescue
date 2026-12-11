const themeToggle = document.getElementById('theme-toggle');

//uses innerHTML to keep styling of consistency with <p><a>'text'</a></p> format of original
function updateText (option) {
  if (option == 'd') {
    themeToggle.innerHTML = '<a>Light Mode</a>'
  } else {
    themeToggle.innerHTML = '<a>Dark Mode</a>'
  }

}

themeToggle.addEventListener('click', function() {
const isDark = document.body.classList.contains('dark-theme');

  if (isDark) {
    updateText('l')
    console.log('clicked')
    document.body.classList.remove('dark-theme');
    localStorage.setItem('theme', 'light');
  }
  else {
    console.log('clicked light')
    updateText('d')
    document.body.classList.add('dark-theme');
    localStorage.setItem('theme', 'dark');
}
});


function loadThemePreference() {
  const savedTheme = localStorage.getItem('theme');
  console.log('loading theme', savedTheme)

if (savedTheme === 'dark') {
  updateText('d')
  document.body.classList.add('dark-theme')
}
else {
  updateText('l')
}
}

loadThemePreference();
