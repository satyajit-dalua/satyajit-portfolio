try {
  if (window.localStorage.getItem('satyajit-theme') === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
} catch {
  // Ignore storage access errors
}
