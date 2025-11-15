document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('btn');
  if (btn) {
    btn.addEventListener('click', () => {
      alert('Olá! Esse é o app.js separado.');
    });
  }
});
