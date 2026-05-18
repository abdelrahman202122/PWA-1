window.addEventListener('load', () => {
  navigator.serviceWorker
    .register('sw.js')
    .then((reg) => {
      console.log('registered', reg);
    })
    .catch((err) => {
      console.log('service worker not registered', err);
    });
});

let deferredPrompt;

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();

  deferredPrompt = event;
});

document.getElementById('installBtn').style.display = 'block';

document.getElementById('installBtn').addEventListener('click', async () => {
  if (!deferredPrompt) return;

  deferredPrompt.prompt();

  const choice = await deferredPrompt.userChoice;

  console.log(choice.outcome);

  deferredPrompt = null;
});
